import { AppTextField } from "../../components/AppTextField";
import { LockIcon, MailIcon } from "../../components/icons";

export function Login() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-canvas-lavender p-4">
            <div className="flex w-full max-w-sm flex-col gap-5 rounded-3xl bg-surface-ice p-6 shadow-soft-card sm:p-7">
                <header className="flex flex-col">
                    <span className="font-display text-[11px] font-semibold leading-[14px] tracking-[0.8px] uppercase text-primary">
                        Acceso al portal
                    </span>
                    <h1 className="mt-1 font-display text-2xl font-bold leading-8 tracking-[-0.25px] text-on-surface">
                        Bienvenido
                    </h1>
                    <p className="mt-1.5 font-sans text-sm font-normal leading-5 text-on-surface-variant">
                        Ingresa tus credenciales para continuar con tu jornada clínica.
                    </p>
                </header>
                <AppTextField
                    label="Correo electrónico"
                    type="email"
                    placeholder="sofia.mendoza@medicontrol.mx"
                    leftIcon={<MailIcon />}
                    required
                />
                <AppTextField
                    label="Contraseña"
                    type="password"
                    placeholder="••••••••••••"
                    leftIcon={<LockIcon />}
                    required
                />
                <button className="mt-2 rounded-lg bg-brand-indigo px-4 py-3 font-sans text-sm font-semibold leading-5 text-on-brand focus:outline-none focus:ring-2 focus:ring-brand-indigo/50">
                    Iniciar sesión
                </button>

            </div>
        </div>
    );
}