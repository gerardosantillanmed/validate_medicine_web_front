import type { SubmitEvent } from "react";
import { useState } from "react";
import { supabase } from "../../services/Supabase";

export const useUsers = () => {

    const [name, setName] = useState('')
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Name:', name);
        console.log('Full Name:', fullName);
        console.log('Email:', email);
        console.log('Password:', password);

        try {
            const { error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        name: name,
                        full_name: fullName,
                    },
                },
            });

            if (error) {
                console.error('Sign Up Error:', error);
            } else {
                console.log('Sign Up Success');
            }
        } catch (error) {
            console.error('Error during sign up:', error);
        } finally {
            // Any cleanup or final steps can be done here
        }

    }

    return { name, setName, fullName, setFullName, email, setEmail, password, setPassword, handleSubmit }
}