import { createBrowserRouter, type RouteObject } from "react-router";
import { Dashboard } from "../pages/dashboard/Dashboard";
import { Login } from "../pages/login/Login";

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

const routes: RouteObject[] = [
    loginRoute,
    dashboardRoute
]

export const AppRouter = createBrowserRouter(routes);