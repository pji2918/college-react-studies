import "./App.css";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import LogoutPage from "./pages/LogoutPage";
import NotFound from "./pages/NotFound";
import PageLayout from "./components/PageLayout";
import CreatePage from "./pages/CreatePage";
import { BrowserRouter, Route, Routes } from "react-router";
import { SessionProvider } from "./contexts/provider";
import ListPage from "./pages/ListPage";
import ViewPage from "./pages/ViewPage";

export default function App() {
    return (
        <SessionProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<PageLayout />}>
                        <Route index element={<MainPage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="logout" element={<LogoutPage />} />
                        <Route path="diaries" element={<ListPage />} />
                        <Route path="diary" element={<CreatePage />} />
                        <Route path="diary/:id" element={<ViewPage />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </SessionProvider>
    );
}
