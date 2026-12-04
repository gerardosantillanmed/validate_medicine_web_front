
interface TopbarProps {
    name?: string;
    role?: string;
    avatarUrl?: string;
}

export function Topbar({
    name = "Gerardo Mendoza",
    role = "ADMINISTRADOR",
    avatarUrl
}: TopbarProps) {
    return (
        <header className="
            flex h-[80px] w-full shrink-0 items-center
            justify-end border-b border-[#E1E2E8]
            bg-[#FDFCFF] px-8
        ">
            {/* Perfil de usuario */}
            <button className="
                flex items-center gap-3 rounded-xl
                p-2 transition-colors hover:bg-[#EFF0F6]
            ">
                {/* Fotografía */}
                <div className="
                    h-11 w-11 overflow-hidden rounded-full
                    border border-[#E1E2E8] bg-[#E5DEFF]
                ">
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="
                            flex h-full w-full items-center
                            justify-center font-semibold
                            text-[#5D36EF]
                        ">
                            {name
                                .split(" ")
                                .slice(0, 2)
                                .map(word => word[0])
                                .join("")
                            }
                        </div>
                    )}
                </div>

                {/* Información */}
                <div className="text-left">
                    <p className="
                        font-['Poppins'] text-sm font-semibold
                        text-[#1C1A29]
                    ">
                        {name}
                    </p>

                    <p className="
                        mt-0.5 font-['Lato'] text-[10px]
                        font-bold tracking-wider text-[#484556]
                    ">
                        {role}
                    </p>
                </div>
            </button>
        </header>
    );
}
