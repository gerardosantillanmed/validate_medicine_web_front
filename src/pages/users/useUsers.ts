import type { SubmitEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { supabaseServices, type UserWithRoles } from "../../services/Supabase";

export const useUsers = () => {
    const [name, setName] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [roles, setRoles] = useState<string[]>([]);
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

        // Validate before signUp so no auth user is created without roles
        if (roles.length === 0) {
            setErrorMsg("Selecciona al menos un rol");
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
                email,
                roles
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

    const toggleRole = (role: string) =>
        setRoles((prev) => prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]);

    function cleanForm() {
        setName("");
        setFullName("");
        setEmail("");
        setPassword("");
        setRoles([]);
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
        roles,
        toggleRole,
        loading,
        errorMsg,
        handleSubmit,
        users,
        usersLoading,
        usersError,
    };
};