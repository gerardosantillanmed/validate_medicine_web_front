import type { ReactNode } from "react";

interface UsersLayoutProps {
    list: ReactNode;
    form: ReactNode;
}

/** Encapsulates the two-column layout for the users list and form. */
export function UsersLayout({ list, form }: UsersLayoutProps) {
    return (
        <div className="grid grid-cols-10">
            <div className="col-span-7 min-w-0 pr-3">
                {list}
            </div>

            <div className="col-span-3 flex items-center justify-center pl-3">
                {form}
            </div>
        </div>
    );
}
