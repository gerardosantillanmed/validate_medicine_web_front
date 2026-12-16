import type { UserWithRoles } from "../../../services/Supabase";

interface UsersListProps {
    users: UserWithRoles[];
    loading: boolean;
    error: string | null;
}

export function UsersList({ users, loading, error }: UsersListProps) {
    const message = loading
        ? "Cargando usuarios…"
        : error
            ? error
            : users.length === 0
                ? "No hay usuarios registrados"
                : null;

    return (
        <div className="relative w-full overflow-x-auto rounded-xl border border-outline-variant bg-surface-ice shadow-xs">
                <table className="w-full text-sm text-left rtl:text-right text-on-surface-variant">
                    <thead className="text-sm text-on-surface-variant bg-surface-variant border-b border-outline-variant">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">Nombre</th>
                            <th scope="col" className="px-6 py-3 font-medium">Correo</th>
                            <th scope="col" className="px-6 py-3 font-medium">Roles</th>
                            <th scope="col" className="px-6 py-3 font-medium">Registrado</th>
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
                            users.map((u) => (
                                <tr key={u.id} className="bg-surface-ice border-b border-outline-variant last:border-b-0 hover:bg-surface-variant">
                                    <th scope="row" className="px-6 py-4 font-medium text-on-surface whitespace-nowrap">
                                        {u.first_name} {u.last_name}
                                    </th>
                                    <td className="px-6 py-4">{u.email}</td>
                                    <td className="px-6 py-4">{u.roles.join(", ") || "—"}</td>
                                    <td className="px-6 py-4">
                                        {new Date(u.created_at).toLocaleDateString("es-MX")}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
        </div>
    )
}
