
import {
    createBrowserRouter,
    Navigate,
    type RouteObject
} from "react-router";

import { Dashboard } from "../pages/dashboard/Dashboard";
import { Login } from "../pages/login/Login";

import { ProtectedRoute } from "./ProtectedRoute";
import { PublicOnlyRoute } from "./PublicOnlyRoute";
import { DashboardLayout } from "../components/layouts/DashboardLayout";



// Rutas públicas
const loginRoute: RouteObject = {
    path: "/login",
    caseSensitive: true,
    element: <Login />
};

// Páginas privadas
const dashboardRoute: RouteObject = {
    path: "/dashboard",
    caseSensitive: true,
    element: <Dashboard />
};

const medicamentosRoute: RouteObject = {
    path: "/medicamentos",
    caseSensitive: true,
    element: <div />
};

// Layout de páginas privadas
const dashboardLayoutRoute: RouteObject = {
    element: <DashboardLayout />,
    children: [
        dashboardRoute,
        medicamentosRoute
    ]
};

// Todo lo que va dentro requiere sesión
const protectedRoutes: RouteObject = {
    element: <ProtectedRoute />,
    children: [dashboardLayoutRoute]
};

// Rutas públicas
const publicRoutes: RouteObject = {
    element: <PublicOnlyRoute />,
    children: [loginRoute]
};

// Ruta por defecto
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
