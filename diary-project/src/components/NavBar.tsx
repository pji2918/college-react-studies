import { useContext } from "react";
import { SessionContext } from "../contexts/context";
import { Link } from "react-router";

export default function NavBar() {
    const { user } = useContext(SessionContext);

    return (
        <>
            <nav className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <Link to="/" className="btn btn-ghost text-xl">
                        일기
                    </Link>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <Link to="/diary">보기</Link>
                        </li>
                        <li>
                            <Link to="/diary">작성</Link>
                        </li>
                        <li>
                            {user ? (
                                <details>
                                    <summary>{user.email}</summary>
                                    <ul className="bg-base-100 rounded-t-none p-2">
                                        <li>
                                            <Link to="/logout">로그아웃</Link>
                                        </li>
                                    </ul>
                                </details>
                            ) : (
                                <Link to="/login">로그인</Link>
                            )}
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
}
