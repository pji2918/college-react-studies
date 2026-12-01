import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import { SessionProvider } from "./contexts/provider";
import LogoutPage from "./pages/LogoutPage";
import CreatePage from "./pages/CreatePage";
import NotFound from "./pages/NotFound";
import PageLayout from "./components/PageLayout";

export default function App() {
    return (
        <SessionProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<PageLayout />}>
                        <Route index element={<MainPage />} />
                        <Route path="create" element={<CreatePage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="logout" element={<LogoutPage />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </SessionProvider>
    );
}
