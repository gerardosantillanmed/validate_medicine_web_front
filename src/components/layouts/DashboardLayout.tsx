
import { Outlet } from "react-router";
import { Sidebar } from "./SideBar";
import { Topbar } from "./TopBar";


export function DashboardLayout() {
    return (
        <div className="
            flex h-screen overflow-hidden
            bg-[#F4F5FB]
        ">
            {/* Menú lateral */}
            <Sidebar />

            {/* Área principal */}
            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar />

                {/* Contenido de las páginas */}
                <main className="
                    min-h-0 flex-1 overflow-y-auto p-8
                ">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
