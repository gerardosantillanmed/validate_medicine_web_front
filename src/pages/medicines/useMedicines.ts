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

export const useMedicines = () => {
    const [name, setName] = useState("");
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

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMsg(null);

        const medName = name.trim();
        if (!medName) {
            setErrorMsg("El nombre del medicamento es obligatorio");
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabaseServices().addMedication(
                medName,
                interactions.map(({ medication_id, risk, description }) => ({
                    medication_id,
                    risk,
                    description: description.trim() || undefined,
                }))
            );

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
        setInteractions([]);
        setErrorMsg(null);
    }

    return {
        name,
        setName,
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
