import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

interface AppLayoutProps {
    children: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="shell">
            <Sidebar />
            <main>{children}</main>
        </div>
    );
}

export default AppLayout;
