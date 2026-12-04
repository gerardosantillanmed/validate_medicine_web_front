
import {
    createBrowserRouter,
    Navigate,
    type RouteObject
} from "react-router";

import { Login } from "../pages/login/Login";

import { DashboardLayout } from "../components/layouts/DashboardLayout";
import { Medicines } from "../pages/medicines/Medicines";
import { Users } from "../pages/users/Users";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicOnlyRoute } from "./PublicOnlyRoute";



// Rutas públicas
const loginRoute: RouteObject = {
    path: "/login",
    caseSensitive: true,
    element: <Login />
};

// Páginas privadas
const usersRoute: RouteObject = {
    path: "/usuarios",
    caseSensitive: true,
    element: <Users />
};

const medicinesRoute: RouteObject = {
    path: "/medicamentos",
    caseSensitive: true,
    element: <Medicines />
};

// Layout de páginas privadas
const dashboardLayoutRoute: RouteObject = {
    element: <DashboardLayout />,
    children: [
        usersRoute,
        medicinesRoute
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
