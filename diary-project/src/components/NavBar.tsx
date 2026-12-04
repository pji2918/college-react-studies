import { useContext } from "react";
import { SessionContext } from "../contexts/context";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function NavBar() {
    const { ready, user } = useContext(SessionContext);
    const { t } = useTranslation();

    return (
        <>
            <nav className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <Link to="/" className="btn btn-ghost text-xl">
                        {t("diary")}
                    </Link>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        {ready && user ? (
                            <>
                                <li>
                                    <Link to="/diaries">{t("read")}</Link>
                                </li>
                                <li>
                                    <Link to="/diary">{t("write")}</Link>
                                </li>
                                <li className="sm:min-w-64">
                                    <details>
                                        <summary>
                                            <span className="max-sm:hidden">
                                                {user.email}
                                            </span>
                                            <span className="sm:hidden">
                                                {t("account")}
                                            </span>
                                        </summary>
                                        <ul className="bg-base-100 rounded-t-none p-2 inset-e-0">
                                            <li>
                                                <Link to="/logout">
                                                    {t("logout")}
                                                </Link>
                                            </li>
                                        </ul>
                                    </details>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link to="/login">{t("login")}</Link>
                            </li>
                        )}
                    </ul>
                </div>
            </nav>
        </>
    );
}
