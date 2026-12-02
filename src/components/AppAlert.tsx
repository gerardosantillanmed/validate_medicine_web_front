import { InfoIcon } from "./icons";

// components/FormAlert.tsx
type FormAlertProps = {
    message: string;
    variant?: "error" | "success" | "info";
};

const styles = {
    error: "bg-red-50 border-red-200 text-red-800",
    success: "bg-green-50 border-green-200 text-green-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
};

export function AppAlert({ message, variant = "error" }: FormAlertProps) {
    if (!message) return null;

    return (
        <div
            role="alert"
            aria-live="assertive"
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${styles[variant]}`}
        >
            <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="font-sans font-medium leading-5">{message}</p>
        </div>
    );
}