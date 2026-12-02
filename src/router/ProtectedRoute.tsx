import { Navigate, Outlet } from "react-router";
import { useSession } from "../services/useSession";

export function ProtectedRoute() {
    const { session, loading } = useSession();

    if (loading) return <p>Cargando...</p>;
    return session ? <Outlet /> : <Navigate to="/login" replace />;
}