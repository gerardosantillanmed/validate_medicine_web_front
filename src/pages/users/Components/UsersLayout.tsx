import type { ReactNode } from "react";

interface UsersLayoutProps {
    list: ReactNode;
    form: ReactNode;
}

/** Encapsulates the two-column layout for the users list and form. */
export function UsersLayout({ list, form }: UsersLayoutProps) {
    return (
        // Each column scrolls on its own; grid-rows-1 caps the row at the page height.
        <div className="grid h-full grid-cols-10 grid-rows-1">
            <div className="col-span-7 min-h-0 min-w-0 overflow-y-auto pr-3">
                {list}
            </div>

            <div className="col-span-3 flex min-h-0 items-start justify-center overflow-y-auto pl-3">
                {form}
            </div>
        </div>
    );
}
