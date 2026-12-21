import type { MedicationWithInteractions, RiskLevel } from "../../../services/Supabase";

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

interface MedicinesListProps {
    medications: MedicationWithInteractions[];
    loading: boolean;
    error: string | null;
}

export function MedicinesList({ medications, loading, error }: MedicinesListProps) {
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
                        <th scope="col" className="px-6 py-3 font-medium">Interacciones</th>
                    </tr>
                </thead>
                <tbody>
                    {message ? (
                        <tr>
                            <td colSpan={2} className={`px-6 py-4 ${error && !loading ? "text-red-600" : ""}`}>
                                {message}
                            </td>
                        </tr>
                    ) : (
                        medications.map((m) => (
                            <tr key={m.id} className="bg-surface-ice border-b border-outline-variant last:border-b-0 hover:bg-surface-variant">
                                <th scope="row" className="px-6 py-4 font-medium text-on-surface whitespace-nowrap align-top">
                                    {m.name}
                                </th>
                                <td className="px-6 py-4">
                                    {m.interactions.length === 0 ? "—" : (
                                        <ul className="flex flex-wrap gap-2">
                                            {m.interactions.map((i) => (
                                                <li
                                                    key={i.id}
                                                    title={i.description ?? undefined}
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${RISK_CLASSES[i.risk]}`}
                                                >
                                                    {i.name} · {RISK_LABELS[i.risk]}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
