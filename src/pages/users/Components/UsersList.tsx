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
        <div className="flex w-full flex-col gap-5 rounded-3xl bg-surface-ice p-6 shadow-soft-card sm:p-7">
            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm text-heading">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-semibold">Nombre</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Correo</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Roles</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Registrado</th>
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
                                <tr key={u.id} className="bg-neutral-primary">
                                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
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
        </div>
    )
}
