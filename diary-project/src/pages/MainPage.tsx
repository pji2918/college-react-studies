import { useContext } from "react";
import { SessionContext } from "../contexts/context";
import { Link } from "react-router";

export default function MainPage() {
    const { user } = useContext(SessionContext);

    if (!user) {
        return (
            <main className="flex flex-col gap-5 justify-center items-center text-center h-full">
                <h1 className="text-5xl font-bold">일기</h1>
                <p className="text-balance">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Incidunt accusamus ipsa beatae facere! Ipsa obcaecati,
                    quaerat excepturi quis neque necessitatibus nihil facilis
                    aut sapiente illo adipisci eaque corrupti corporis
                    voluptatem.
                </p>
            </main>
        );
    } else {
        return (
            <main>
                you are the {user.email}! <Link to="/logout">Sign out</Link>
            </main>
        );
    }
}
