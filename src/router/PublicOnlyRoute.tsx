// src/router/PublicOnlyRoute.tsx
import { Navigate, Outlet } from "react-router";
import { useSession } from "../services/useSession";

export function PublicOnlyRoute() {
    const { session, loading } = useSession();

    if (loading) return <p>Cargando...</p>;
    return session ? <Navigate to="/dashboard" replace /> : <Outlet />;
}