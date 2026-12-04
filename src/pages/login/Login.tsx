import pildoras from "../../assets/images/pildoras-medicas.svg";
import { AppAlert } from "../../components/AppAlert";
import { AppTextField } from "../../components/AppTextField";
import { LockIcon, MailIcon } from "../../components/icons";
import { useLogin } from "./useLogin";

export function Login() {

    const { email, setEmail, password, setPassword, error, handleSubmit, loading } = useLogin();

    return (

        <div className="grid grid-cols-5 min-h-screen">

            {/* Lado izquierdo: 2/5 */}
            <div className="col-span-2 bg-brand-indigo flex items-center justify-center">
                <div className="flex w-full flex-col gap-5 rounded-3xl p-6 sm:p-7">
                    <img src={pildoras} className="w-full h-auto rounded-3xl" alt="Píldoras y cruz médica" />
                    <h1 className="text-white text-center mt-1 font-display text-2xl font-bold leading-8 tracking-[-0.25px] text-on-surface">
                        Tu salud, bajo control
                    </h1>
                    <p className="text-white text-center mt-1.5 font-sans text-sm font-normal leading-5 text-on-surface-variant">
                        Monitorea inventarios farmacológicos, detecta interacciones clínicas al instante y coordina a tu equipo médico desde una plataforma segura.
                    </p>
                </div>
            </div>

            {/* Lado derecho: 3/5 */}
            <div className="col-span-3 flex items-center justify-center">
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
                    <form
                        onSubmit={handleSubmit}
                        className="flex w-full max-w-sm flex-col gap-6"
                    >
                        <AppTextField
                            label="Correo electrónico"
                            type="email"
                            placeholder="sofia.mendoza@medicontrol.mx"
                            leftIcon={<MailIcon />}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <AppTextField
                            label="Contraseña"
                            type="password"
                            placeholder="••••••••••••"
                            leftIcon={<LockIcon />}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="text-white mt-2 rounded-lg bg-brand-indigo px-4 py-3 font-sans text-sm font-semibold leading-5 text-on-brand focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Ingresando..." : "Iniciar sesión"}
                        </button>

                    </form>
                    <AppAlert message={error} variant="error" />
                </div>
            </div>



        </div>



    );
}