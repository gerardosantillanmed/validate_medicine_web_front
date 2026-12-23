import type { SubmitEvent } from "react";
import { AppTextField } from "../../../components/AppTextField";
import type { Medication, RiskLevel } from "../../../services/Supabase";
import type { InteractionRow, PresentationRow } from "../useMedicines";
import { RISK_LABELS } from "./MedicinesList";

interface MedicinesFormProps {
    name: string;
    setName: (value: string) => void;
    category: string;
    setCategory: (value: string) => void;
    presentations: PresentationRow[];
    addPresentation: () => void;
    updatePresentation: (key: string, patch: Partial<PresentationRow>) => void;
    removePresentation: (key: string) => void;
    catalog: Medication[];
    interactions: InteractionRow[];
    addInteraction: (id: number) => void;
    updateInteraction: (id: number, patch: Partial<InteractionRow>) => void;
    removeInteraction: (id: number) => void;
    loading: boolean;
    errorMsg: string | null;
    handleSubmit: (e: SubmitEvent<HTMLFormElement>) => Promise<void>;
    cleanForm: () => void;
}

const fieldClass =
    "w-full rounded-lg border border-outline-variant bg-surface-ice px-2 py-1.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-indigo/50";

const PRESENTATION_FIELDS: {
    field: Exclude<keyof PresentationRow, "key">;
    label: string;
    placeholder?: string;
    required?: boolean;
    numeric?: boolean;
}[] = [
    { field: "clave", label: "Clave", placeholder: "010.000.0525.00", required: true },
    { field: "form", label: "Forma", placeholder: "Tableta", required: true },
    { field: "routes", label: "Vías (separadas por coma)", placeholder: "oral, intravenosa", required: true },
    { field: "strength", label: "Concentración", placeholder: "100 mg", required: true },
    { field: "max_daily_mg", label: "Máx. diaria (mg)", numeric: true },
    { field: "max_unit_mg", label: "Máx. por toma (mg)", numeric: true },
    { field: "unit_price", label: "Precio unitario", numeric: true },
];

const buttonClass =
    "text-white mt-2 rounded-lg bg-brand-indigo px-4 py-3 font-sans text-sm font-semibold leading-5 text-on-brand focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 disabled:cursor-not-allowed disabled:opacity-60";

export function MedicinesForm({
    name, setName, category, setCategory,
    presentations, addPresentation, updatePresentation, removePresentation,
    catalog, interactions, addInteraction, updateInteraction, removeInteraction,
    loading, errorMsg, handleSubmit, cleanForm,
}: MedicinesFormProps) {
    const available = catalog.filter((m) => !interactions.some((i) => i.medication_id === m.id));

    return (
        <div className="flex w-full flex-col gap-5 rounded-3xl bg-surface-ice shadow-soft-card sm:p-7">
            <header className="flex flex-col">
                <span className="font-display text-[11px] font-semibold leading-[14px] tracking-[0.8px] uppercase text-primary">
                    MEDICAMENTO E INTERACCIONES
                </span>
                <h1 className="mt-1 font-display text-2xl font-bold leading-8 tracking-[-0.25px] text-on-surface">
                    Agregar medicamento
                </h1>
            </header>

            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
                <AppTextField
                    label="Nombre"
                    type="text"
                    placeholder="Paracetamol"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <AppTextField
                    label="Categoría"
                    type="text"
                    placeholder="Antibiótico"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <section className="flex flex-col gap-3">
                    <h2 className="font-sans text-sm font-semibold text-on-surface">Presentaciones</h2>
                    {presentations.map((p, index) => (
                        <fieldset key={p.key} className="min-w-0 rounded-xl border border-outline-variant p-3">
                            <legend className="px-1 text-sm font-medium text-on-surface">Presentación {index + 1}</legend>
                            <div className="flex flex-col gap-3">
                                {PRESENTATION_FIELDS.map(({ field, label, placeholder, required, numeric }) => (
                                    <label key={field} className="flex flex-col gap-1 text-sm text-on-surface-variant">
                                        <span>
                                            {label}
                                            {required && <span className="ml-0.5 text-error" aria-hidden="true">*</span>}
                                        </span>
                                        <input
                                            className={fieldClass}
                                            type={numeric ? "number" : "text"}
                                            min={numeric ? 0 : undefined}
                                            step={numeric ? "any" : undefined}
                                            placeholder={placeholder}
                                            required={required}
                                            value={p[field]}
                                            onChange={(e) => updatePresentation(p.key, { [field]: e.target.value })}
                                        />
                                    </label>
                                ))}
                                <button
                                    type="button"
                                    aria-label={`Quitar presentación ${index + 1}`}
                                    className="self-end text-sm text-red-600 hover:text-red-800"
                                    onClick={() => removePresentation(p.key)}
                                >
                                    Quitar
                                </button>
                            </div>
                        </fieldset>
                    ))}
                    <button
                        type="button"
                        onClick={addPresentation}
                        className="self-start text-sm font-semibold text-primary hover:underline"
                    >
                        + Agregar presentación
                    </button>
                </section>

                <label className="flex flex-col gap-2 font-sans text-sm font-semibold text-on-surface">
                    Interactúa con
                    <select
                        className={fieldClass}
                        value=""
                        onChange={(e) => addInteraction(Number(e.target.value))}
                    >
                        <option value="" disabled>Selecciona un medicamento…</option>
                        {available.map((m) => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                    </select>
                </label>

                {interactions.length > 0 && (
                    <div className="w-full overflow-x-auto rounded-xl border border-outline-variant">
                        <table className="w-full text-sm text-left text-on-surface-variant">
                            <thead className="bg-surface-variant border-b border-outline-variant">
                                <tr>
                                    <th scope="col" className="px-3 py-2 font-medium">Medicamento</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Riesgo</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Descripción</th>
                                    <th scope="col" className="px-3 py-2"><span className="sr-only">Quitar</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {interactions.map((i) => (
                                    <tr key={i.medication_id} className="border-b border-outline-variant last:border-b-0">
                                        <th scope="row" className="px-3 py-2 font-medium text-on-surface">{i.name}</th>
                                        <td className="px-3 py-2">
                                            <select
                                                aria-label={`Riesgo con ${i.name}`}
                                                className={fieldClass}
                                                value={i.risk}
                                                onChange={(e) => updateInteraction(i.medication_id, { risk: e.target.value as RiskLevel })}
                                            >
                                                {Object.entries(RISK_LABELS).map(([value, label]) => (
                                                    <option key={value} value={value}>{label}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-3 py-2">
                                            <input
                                                aria-label={`Descripción de la interacción con ${i.name}`}
                                                className={fieldClass}
                                                value={i.description}
                                                onChange={(e) => updateInteraction(i.medication_id, { description: e.target.value })}
                                            />
                                        </td>
                                        <td className="px-3 py-2">
                                            <button
                                                type="button"
                                                aria-label={`Quitar ${i.name}`}
                                                className="text-red-600 hover:text-red-800"
                                                onClick={() => removeInteraction(i.medication_id)}
                                            >
                                                ✕
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {errorMsg && <p role="alert" className="text-sm text-red-600">{errorMsg}</p>}

                <div className="grid grid-cols-2 gap-6">
                    <button type="button" onClick={cleanForm} className={buttonClass}>
                        Cancelar
                    </button>
                    <button type="submit" disabled={loading} className={buttonClass}>
                        {loading ? "Guardando…" : "Guardar"}
                    </button>
                </div>
            </form>
        </div>
    );
}
