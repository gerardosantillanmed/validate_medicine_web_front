

import { NavLink } from "react-router";

const APP_VERSION = "1.0.0";

const menuItems = [
    {
        label: "Usuarios",
        path: "/dashboard",
    },
    {
        label: "Medicamentos",
        path: "/medicamentos"
    }
];

export function Sidebar() {
    return (
        <aside className="
            flex h-screen w-[260px] shrink-0 flex-col
            bg-gradient-to-b from-[#6D4AFF] to-[#5B3CE0]
            px-5 py-6 text-white
        ">
            {/* Logo */}
            <div className="mb-12 flex items-center gap-3 px-2">
                <div className="
                    flex h-11 w-11 items-center justify-center
                    rounded-full bg-white text-[#5D36EF]
                ">
                </div>

                <div>
                    <h1 className="font-['Poppins'] text-xl font-bold">
                        MediControl
                    </h1>
                    <span className="
                        text-[10px] font-semibold tracking-[1.5px]
                    ">
                        CLÍNICA CENTRAL
                    </span>
                </div>
            </div>

            {/* Navegación */}
            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => {

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                flex min-h-[46px] items-center gap-3
                                rounded-full px-4
                                font-['Lato'] text-sm font-semibold
                                transition-all duration-150
                                ${isActive
                                    ? "bg-[#441ACA] text-white shadow-sm"
                                    : "text-white/90 hover:bg-white/10"
                                }
                            `}
                        >
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            {/* Versión */}
            <div className="mt-auto px-3 pb-2">
                <div className="border-t border-white/20 pt-5">
                    <p className="text-xs font-medium text-white/70">
                        MediControl
                    </p>

                    <p className="mt-1 text-xs text-white/50">
                        Versión {APP_VERSION}
                    </p>
                </div>
            </div>
        </aside>
    );
}
