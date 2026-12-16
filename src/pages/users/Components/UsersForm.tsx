import type { SubmitEvent } from "react";
import { AppTextField } from "../../../components/AppTextField";
import { LockIcon, MailIcon } from "../../../components/icons";

interface UsersFormProps {
    name: string;
    setName: (value: string) => void;
    fullName: string;
    setFullName: (value: string) => void;
    email: string;
    setEmail: (value: string) => void;
    password: string;
    setPassword: (value: string) => void;
    roles: string[];
    toggleRole: (role: string) => void;
    handleSubmit: (e: SubmitEvent<HTMLFormElement>) => Promise<void>;
}

export function UsersForm(
    { name, setName, fullName, setFullName, email, setEmail, password, setPassword, roles, toggleRole, handleSubmit }: UsersFormProps
) {
    return (
        <div className="flex w-full flex-col gap-5 rounded-3xl bg-surface-ice shadow-soft-card sm:p-7" >
            <header className="flex flex-col">
                <span className="font-display text-[11px] font-semibold leading-[14px] tracking-[0.8px] uppercase text-primary">
                    PERFIL Y PERMISOS
                </span>
                <h1 className="mt-1 font-display text-2xl font-bold leading-8 tracking-[-0.25px] text-on-surface">
                    Agregar usuario
                </h1>
            </header>

            <form
                onSubmit={handleSubmit}
                className="flex w-full flex-col gap-6"
            >
                <AppTextField
                    label="Nombre"
                    type="text"
                    placeholder="Sofía Mendoza"
                    leftIcon={<MailIcon />}
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <AppTextField
                    label="Apellidos"
                    type="text"
                    placeholder="Mendoza García"
                    leftIcon={<MailIcon />}
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />
                <AppTextField
                    label="Correo electrónico"
                    type="email"
                    placeholder="sofia.mendoza@medicontrol.mx"
                    leftIcon={<MailIcon />}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <AppTextField
                    label="Contraseña"
                    type="password"
                    placeholder="••••••••••••"
                    leftIcon={<LockIcon />}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <fieldset className="flex flex-grid gap-10">
                    <legend className="font-sans text-sm font-semibold text-on-surface">Roles</legend>

                    {[["chemist", "Químico"], ["manager", "Manager"]].map(([value, label]) => (
                        <label key={value} className="flex items-center gap-2 font-sans text-sm text-on-surface">
                            <input
                                type="checkbox"
                                checked={roles.includes(value)}
                                onChange={() => toggleRole(value)}
                            />
                            {label}
                        </label>
                    ))}
                    
                </fieldset>
                <div className="grid grid-cols-2 gap-6">
                    <button
                        type="button"
                        className="text-white mt-2 rounded-lg bg-brand-indigo px-4 py-3 font-sans text-sm font-semibold leading-5 text-on-brand focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="text-white mt-2 rounded-lg bg-brand-indigo px-4 py-3 font-sans text-sm font-semibold leading-5 text-on-brand focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Guardar
                    </button>
                </div>

            </form>

        </div >
    )
}