import { Outlet } from "react-router";
import NavBar from "./NavBar";

export default function PageLayout() {
    return (
        <div className="flex flex-col h-dvh font-sans">
            <NavBar />
            <Outlet />
        </div>
    );
}
