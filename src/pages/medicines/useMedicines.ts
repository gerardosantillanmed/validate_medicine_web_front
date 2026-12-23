import type { SubmitEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import {
    supabaseServices,
    type Medication,
    type MedicationWithInteractions,
    type RiskLevel,
} from "../../services/Supabase";

export interface InteractionRow {
    medication_id: number;
    name: string;
    risk: RiskLevel;
    description: string;
}

/** Form values as typed; converted to NewPresentation on submit. */
export interface PresentationRow {
    key: string;
    clave: string;
    form: string;
    routes: string;
    strength: string;
    max_daily_mg: string;
    max_unit_mg: string;
    unit_price: string;
}

const toNumber = (value: string) => (value === "" ? undefined : Number(value));

export const useMedicines = () => {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [presentations, setPresentations] = useState<PresentationRow[]>([]);
    const [interactions, setInteractions] = useState<InteractionRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const [catalog, setCatalog] = useState<Medication[]>([]);
    const [medications, setMedications] = useState<MedicationWithInteractions[]>([]);
    const [medicationsLoading, setMedicationsLoading] = useState(true);
    const [medicationsError, setMedicationsError] = useState<string | null>(null);

    const loadMedications = useCallback(async () => {
        const [list, all] = await Promise.all([
            supabaseServices().listMedicationsWithInteractions(),
            supabaseServices().listMedications(),
        ]);
        setMedicationsError(list.error ? list.error.message : null);
        if (!list.error) setMedications(list.medications);
        if (!all.error) setCatalog(all.medications);
        setMedicationsLoading(false);
    }, []);

    useEffect(() => {
        loadMedications();
    }, [loadMedications]);

    const addInteraction = (id: number) => {
        const med = catalog.find((m) => m.id === id);
        if (!med || interactions.some((i) => i.medication_id === id)) return;
        setInteractions((prev) => [...prev, { medication_id: med.id, name: med.name, risk: "green", description: "" }]);
    };

    const updateInteraction = (id: number, patch: Partial<InteractionRow>) =>
        setInteractions((prev) => prev.map((i) => (i.medication_id === id ? { ...i, ...patch } : i)));

    const removeInteraction = (id: number) =>
        setInteractions((prev) => prev.filter((i) => i.medication_id !== id));

    const addPresentation = () =>
        setPresentations((prev) => [...prev, {
            key: crypto.randomUUID(), clave: "", form: "", routes: "", strength: "",
            max_daily_mg: "", max_unit_mg: "", unit_price: "",
        }]);

    const updatePresentation = (key: string, patch: Partial<PresentationRow>) =>
        setPresentations((prev) => prev.map((p) => (p.key === key ? { ...p, ...patch } : p)));

    const removePresentation = (key: string) =>
        setPresentations((prev) => prev.filter((p) => p.key !== key));

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMsg(null);

        const medName = name.trim();
        if (!medName) {
            setErrorMsg("El nombre del medicamento es obligatorio");
            return;
        }

        const newPresentations = presentations.map((p) => ({
            clave: p.clave.trim(),
            form: p.form.trim(),
            routes: p.routes.split(",").map((r) => r.trim().toLowerCase()).filter(Boolean),
            strength: p.strength.trim(),
            max_daily_mg: toNumber(p.max_daily_mg),
            max_unit_mg: toNumber(p.max_unit_mg),
            unit_price: toNumber(p.unit_price),
        }));
        // Same rules as the medication_presentations constraints
        if (newPresentations.some((p) => !p.clave || !p.form || !p.strength || p.routes.length === 0)) {
            setErrorMsg("Cada presentación necesita clave, forma, vías y concentración");
            return;
        }
        if (newPresentations.some((p) => p.max_daily_mg === 0 || p.max_unit_mg === 0)) {
            setErrorMsg("Las dosis máximas deben ser mayores que 0");
            return;
        }
        if (newPresentations.some((p) => p.max_unit_mg !== undefined && p.max_daily_mg !== undefined && p.max_unit_mg > p.max_daily_mg)) {
            setErrorMsg("La dosis máxima por toma no puede superar la dosis máxima diaria");
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabaseServices().addMedication({
                name: medName,
                category: category.trim() || undefined,
                interactions: interactions.map(({ medication_id, risk, description }) => ({
                    medication_id,
                    risk,
                    description: description.trim() || undefined,
                })),
                presentations: newPresentations,
            });

            if (error) {
                setErrorMsg(error.message);
                return;
            }

            cleanForm();
            loadMedications();
        } catch (err) {
            console.error("Unexpected error:", err);
            setErrorMsg(err instanceof Error ? err.message : "Unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    function cleanForm() {
        setName("");
        setCategory("");
        setPresentations([]);
        setInteractions([]);
        setErrorMsg(null);
    }

    return {
        name,
        setName,
        category,
        setCategory,
        presentations,
        addPresentation,
        updatePresentation,
        removePresentation,
        catalog,
        interactions,
        addInteraction,
        updateInteraction,
        removeInteraction,
        loading,
        errorMsg,
        handleSubmit,
        cleanForm,
        medications,
        medicationsLoading,
        medicationsError,
    };
};
