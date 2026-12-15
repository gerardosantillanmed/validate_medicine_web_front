import { UsersForm } from "./Components/UsersForm";
import { UsersLayout } from "./Components/UsersLayout";
import { UsersList } from "./Components/UsersList";
import { useUsers } from "./useUsers";

export function Users() {

    const user = useUsers()

    return (
        <UsersLayout
            list={<UsersList users={user.users} loading={user.usersLoading} error={user.usersError} />}
            form={
                <UsersForm {...user} />
            }
        />
    );
}