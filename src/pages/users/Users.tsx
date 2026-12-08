import { UsersForm } from "./Components/UsersForm";
import { UsersLayout } from "./Components/UsersLayout";
import { UsersList } from "./Components/UsersList";

export function Users() {
    return (
        <UsersLayout
            list={<UsersList />}
            form={<UsersForm />}
        />
    );
}