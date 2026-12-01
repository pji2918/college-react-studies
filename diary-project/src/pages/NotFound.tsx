import { Link } from "react-router";

export default function NotFound() {
    return (
        <main className="p-10 flex flex-col gap-5 justify-center items-center h-full">
            <h1 className="font-bold text-4xl text-center">404 Not Found</h1>
            <Link to="/" className="btn btn-primary">
                메인 페이지로 이동
            </Link>
        </main>
    );
}
