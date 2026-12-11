import type { SubmitEvent } from "react";
import { useState } from "react";
import { supabaseServices } from "../../services/Supabase";

export const useUsers = () => {
    const [name, setName] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg(null);

        const firstName = name.trim()
        const lastName = fullName.trim()

        if (!firstName || !lastName || !email.trim()) {
            setErrorMsg("Nombre, apellidos y correo son obligatorios");
            setLoading(false);
            return;
        }
        
        try {

            const { error: signUpError } = await supabaseServices().signUpUser(email, password);

            if (signUpError) {
                setErrorMsg(signUpError.message);
                return;
            }

            const { error: addUserError } = await supabaseServices().addUser(
                firstName,
                lastName,
                email
            )

            if (addUserError) {
                setErrorMsg(addUserError.message);
                return;
            }

            cleanForm()

        } catch (err) {
            console.error("Unexpected error:", err);
            setErrorMsg(
                err instanceof Error ? err.message : "Unexpected error occurred"
            );
        } finally {
            setLoading(false);
        }
    };

    function splitFullName(fullName: string): { firstName: string; lastName: string } {
        const parts = fullName.trim().split(/\s+/);
        const firstName = parts[0] || "";
        const lastName = parts.slice(1).join(" ") || "";
        return { firstName, lastName };
    }

    function cleanForm() {
        setName("");
        setFullName("");
        setEmail("");
        setPassword("");
        setErrorMsg(null);
    }

    return {
        name,
        setName,
        fullName,
        setFullName,
        email,
        setEmail,
        password,
        setPassword,
        loading,
        errorMsg,
        handleSubmit,
    };
};