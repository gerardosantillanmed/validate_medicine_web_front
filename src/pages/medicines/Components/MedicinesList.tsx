import { Fragment, useEffect, useRef, useState } from "react";
import type { MedicationWithInteractions, RiskLevel } from "../../../services/Supabase";
import { EditIcon, InteractionsIcon } from "../../../components/icons";

export const RISK_LABELS: Record<RiskLevel, string> = {
    green: "Bajo",
    yellow: "Moderado",
    red: "Alto",
};

export const RISK_CLASSES: Record<RiskLevel, string> = {
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    red: "bg-red-100 text-red-800",
};

const RISK_ORDER: RiskLevel[] = ["red", "yellow", "green"];

interface MedicinesListProps {
    medications: MedicationWithInteractions[];
    loading: boolean;
    error: string | null;
    variant?: "accordion" | "modal";
}

// Interacciones agrupadas por nivel (Alto, Moderado, Bajo); se usa en acordeón y modal.
function InteractionGroups({ medication }: { medication: MedicationWithInteractions }) {
    return (
        <div className="space-y-4">
            {RISK_ORDER.map((risk) => {
                const items = medication.interactions.filter((i) => i.risk === risk);
                if (items.length === 0) return null;
                return (
                    <section key={risk}>
                        <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                            <span className={`rounded-full px-2 py-0.5 ${RISK_CLASSES[risk]}`}>{RISK_LABELS[risk]}</span>
                            {items.length}
                        </h3>
                        <ul className="divide-y divide-outline-variant">
                            {items.map((i) => (
                                <li key={i.id} className="py-2">
                                    <p className="font-medium text-on-surface">{i.name}</p>
                                    {i.description && <p className="text-on-surface-variant">{i.description}</p>}
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}

function InteractionsDialog({ medication, onClose }: {
    medication: MedicationWithInteractions | null;
    onClose: () => void;
}) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (medication) ref.current?.showModal();
        else ref.current?.close();
    }, [medication]);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            className="m-auto w-full max-w-lg rounded-xl bg-surface-ice p-0 text-sm shadow-lg backdrop:bg-black/40"
        >
            {medication && (
                <div className="p-6">
                    <div className="mb-4 flex items-start justify-between gap-4">
                        <h2 className="text-base font-semibold text-on-surface">Interacciones de {medication.name}</h2>
                        <button type="button" onClick={onClose} aria-label="Cerrar" className="cursor-pointer text-on-surface-variant">✕</button>
                    </div>
                    <div className="max-h-[60vh] overflow-y-auto">
                        <InteractionGroups medication={medication} />
                    </div>
                </div>
            )}
        </dialog>
    );
}

export function MedicinesList({ medications, loading, error, variant = "accordion" }: MedicinesListProps) {
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [selected, setSelected] = useState<MedicationWithInteractions | null>(null);

    const message = loading
        ? "Cargando medicamentos…"
        : error
            ? error
            : medications.length === 0
                ? "No hay medicamentos registrados"
                : null;

    return (
        <div className="relative w-full overflow-x-auto rounded-xl border border-outline-variant bg-surface-ice shadow-xs">
            <table className="w-full text-sm text-left rtl:text-right text-on-surface-variant">
                <thead className="text-sm text-on-surface-variant bg-surface-variant border-b border-outline-variant">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-medium">Medicamento</th>
                        <th scope="col" className="px-6 py-3 font-medium">Categoría</th>
                        <th scope="col" className="px-6 py-3 font-medium">Presentación</th>
                        <th scope="col" className="px-6 py-3 font-medium text-right">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {message ? (
                        <tr>
                            <td colSpan={4} className={`px-6 py-4 ${error && !loading ? "text-red-600" : ""}`}>
                                {message}
                            </td>
                        </tr>
                    ) : (
                        medications.map((m) => {
                            const expanded = variant === "accordion" && expandedId === m.id;
                            const hasInteractions = m.interactions.length > 0;
                            return (
                                <Fragment key={m.id}>
                                    <tr className="bg-surface-ice border-b border-outline-variant last:border-b-0 hover:bg-surface-variant">
                                        <th scope="row" className="px-6 py-4 font-medium text-on-surface whitespace-nowrap">
                                            {m.name}
                                        </th>
                                        <td className="px-6 py-4">{m.category ?? "—"}</td>
                                        <td className="px-6 py-4">
                                            {m.presentations.length === 0
                                                ? "—"
                                                : m.presentations.map((p) => <p key={p.id}>{p.form} · {p.strength}</p>)}
                                        </td>
                                        <td className="px-6 py-2 text-right whitespace-nowrap">
                                            <button
                                                type="button"
                                                disabled={!hasInteractions}
                                                aria-label={hasInteractions ? `Ver interacciones de ${m.name}` : `${m.name} no tiene interacciones`}
                                                title={hasInteractions ? `Interacciones (${m.interactions.length})` : "Sin interacciones"}
                                                aria-expanded={variant === "accordion" ? expanded : undefined}
                                                onClick={() => variant === "accordion"
                                                    ? setExpandedId(expanded ? null : m.id)
                                                    : setSelected(m)}
                                                className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-on-surface disabled:cursor-not-allowed disabled:opacity-40 ${expanded ? "bg-surface-variant text-on-surface" : ""}`}
                                            >
                                                <InteractionsIcon className="size-5" />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label={`Editar ${m.name}`}
                                                title="Editar"
                                                className="ml-1 inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-on-surface"
                                            >
                                                <EditIcon className="size-5" />
                                            </button>
                                        </td>
                                    </tr>
                                    {expanded && (
                                        <tr className="border-b border-outline-variant bg-surface-ice last:border-b-0">
                                            <td colSpan={4} className="px-6 pb-5 pt-1">
                                                <InteractionGroups medication={m} />
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            );
                        })
                    )}
                </tbody>
            </table>
            {variant === "modal" && <InteractionsDialog medication={selected} onClose={() => setSelected(null)} />}
        </div>
    );
}
