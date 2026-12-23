import { UsersLayout } from "../users/Components/UsersLayout";
import { MedicinesForm } from "./Components/MedicinesForm";
import { MedicinesList } from "./Components/MedicinesList";
import { useMedicines } from "./useMedicines";

export function Medicines() {
    const medicines = useMedicines();

    return (
        <UsersLayout
            list={
                <MedicinesList
                    medications={medicines.medications}
                    loading={medicines.medicationsLoading}
                    error={medicines.medicationsError}
                /* variant="modal" */
                />
            }
            form={<MedicinesForm {...medicines} />}
        />
    );
}
