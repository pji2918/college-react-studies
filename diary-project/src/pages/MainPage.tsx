import { useContext } from "react";
import { SessionContext } from "../contexts/context";
import { Link } from "react-router";

export default function MainPage() {
    const { ready, user } = useContext(SessionContext);

    if (ready && user) {
        return (
            <main className="flex flex-col gap-8 justify-center items-center text-center h-full">
                <p>you are the {user.email}!</p>
                <Link to="/logout">Sign out</Link>
            </main>
        );
    } else {
        return (
            <main className="flex flex-col gap-8 justify-center items-center text-center h-full">
                <h1 className="text-5xl font-bold">일기</h1>
                <p className="text-balance md:max-w-lg">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Incidunt accusamus ipsa beatae facere! Ipsa obcaecati,
                    quaerat excepturi quis neque necessitatibus nihil facilis
                    aut sapiente illo adipisci eaque corrupti corporis
                    voluptatem.
                </p>
                <Link to="/login" className="btn btn-primary btn-lg">
                    로그인하여 일기 작성 시작하기
                </Link>
            </main>
        );
    }
}
