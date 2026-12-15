import type { SubmitEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { supabaseServices, type UserWithRoles } from "../../services/Supabase";

export const useUsers = () => {
    const [name, setName] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [users, setUsers] = useState<UserWithRoles[]>([]);
    const [usersLoading, setUsersLoading] = useState(true);
    const [usersError, setUsersError] = useState<string | null>(null);

    const loadUsers = useCallback(async () => {
        const { users, error } = await supabaseServices().listUsers();
        setUsersError(error ? error.message : null);
        if (!error) setUsers(users);
        setUsersLoading(false);
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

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
            loadUsers()

        } catch (err) {
            console.error("Unexpected error:", err);
            setErrorMsg(
                err instanceof Error ? err.message : "Unexpected error occurred"
            );
        } finally {
            setLoading(false);
        }
    };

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
        users,
        usersLoading,
        usersError,
    };
};