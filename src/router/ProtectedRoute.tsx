
import { Navigate, Outlet } from "react-router";
import { useIdleTimeout } from "../services/useIdleTimeout";
import { useSession } from "../services/useSession";

export function ProtectedRoute() {
    const { session, loading } = useSession();

    useIdleTimeout(!!session);

    if (loading) return <p>Cargando...</p>;

    return session ? <Outlet /> : <Navigate to="/login" replace />;
}
