import type { SubmitEvent } from "react";
import { useState } from "react";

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
    }


    return { name, setName, fullName, setFullName, email, setEmail, password, setPassword, handleSubmit }
}