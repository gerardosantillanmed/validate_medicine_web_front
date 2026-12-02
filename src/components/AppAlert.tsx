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
            <svg
                className="mt-0.5 h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="font-sans font-medium leading-5">{message}</p>
        </div>
    );
}