import type { SubmitEvent } from "react";
import { useState } from "react";

export const useLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Email:', email);
        console.log('Password:', password);

        if (email === 'gerardo@gmail.com' || !password) {
            setError('Por favor, completa todos los campos.');
            return;
        }

        setLoading(true);
        setError('');

    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        error,
        loading,
        handleSubmit
    };

}