import { createBrowserRouter, Navigate, type RouteObject } from "react-router";
import { Dashboard } from "../pages/dashboard/Dashboard";
import { Login } from "../pages/login/Login";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicOnlyRoute } from "./PublicOnlyRoute";

const loginRoute: RouteObject = {
    path: "/login",
    caseSensitive: true,
    element: <Login />
};

const dashboardRoute: RouteObject = {
    path: "/dashboard",
    caseSensitive: true,
    element: <Dashboard />
}

// Todo lo que va dentro requiere sesión
const protectedRoutes: RouteObject = {
    element: <ProtectedRoute />,
    children: [dashboardRoute]
};

const publicRoutes: RouteObject = {
    element: <PublicOnlyRoute />,
    children: [loginRoute]
};

const fallbackRoute: RouteObject = {
    path: "*",
    element: <Navigate to="/login" replace />
};

const routes: RouteObject[] = [
    publicRoutes,
    protectedRoutes,
    fallbackRoute
];

export const AppRouter = createBrowserRouter(routes);