import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

export interface UserWithRoles {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  created_at: string;
  roles: string[];
}

export const supabaseServices = () => {

  const listUsers = async () => {
    const { data, error } = await supabase.functions.invoke<{ users: UserWithRoles[] }>('list-users')
    return { users: data?.users ?? [], error }
  }

  const addUser = async (firstName: string, lastName: string, email: string, roles: string[]) => {
    const { data, error } = await supabase.functions.invoke('create-user-with-roles', {
      body: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        roles
      }
    })
    return { data, error }
  }

  const signUpUser = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });
    return { data, error };
  }

  return {
    addUser,
    signUpUser,
    listUsers
  }
}
