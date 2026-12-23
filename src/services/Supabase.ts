import { createClient, FunctionsHttpError } from "@supabase/supabase-js";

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

export type RiskLevel = "green" | "yellow" | "red";

export interface Medication {
  id: number;
  name: string;
}

export interface MedicationWithInteractions extends Medication {
  interactions: (Medication & { risk: RiskLevel; description: string | null })[];
  category: string | null;
  presentations: { id: number; form: string; strength: string }[];
}

export interface NewInteraction {
  medication_id: number;
  risk: RiskLevel;
  description?: string;
}

export interface NewPresentation {
  clave: string;
  form: string;
  routes: string[];
  strength: string;
  max_daily_mg?: number;
  max_unit_mg?: number;
  unit_price?: number;
}

export interface NewMedication {
  name: string;
  category?: string;
  interactions?: NewInteraction[];
  presentations?: NewPresentation[];
}

export const supabaseServices = () => {

  // These edge functions only accept GET; invoke defaults to POST
  const listMedicationsWithInteractions = async () => {
    const { data, error } = await supabase.functions.invoke<MedicationWithInteractions[]>('get-medication-with-interaction', { method: 'GET' })
    return { medications: data ?? [], error }
  }

  const listMedications = async () => {
    const { data, error } = await supabase.functions.invoke<Medication[]>('get-medications', { method: 'GET' })
    return { medications: data ?? [], error }
  }

  const addMedication = async (medication: NewMedication) => {
    const { data, error } = await supabase.functions.invoke<{ id: number }>('add-medications', {
      body: medication
    })
    // On non-2xx, error.message is generic; the real reason comes in the body as { error }
    if (error instanceof FunctionsHttpError) {
      const body = await error.context.json().catch(() => null)
      if (body?.error) error.message = body.error
    }
    return { data, error }
  }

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
    listUsers,
    listMedicationsWithInteractions,
    listMedications,
    addMedication
  }
}
