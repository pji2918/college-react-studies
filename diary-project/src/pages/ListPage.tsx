import { useContext, useEffect, useState } from "react";
import { SessionContext } from "../contexts/context";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/auth-js";
import { useNavigate } from "react-router";

type Diary = {
    author: string;
    content: string;
    created_at: string;
    id: number;
    title: string;
    weather: string | null;
};

export default function ListPage() {
    const { ready, user } = useContext(SessionContext);
    const [diaries, setDiaries] = useState<Diary[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async (user: User) => {
            const query = await supabase
                .schema("diary")
                .from("diaries")
                .select()
                .eq("author", user.id)
                .order("id", { ascending: true });

            if (query.data) {
                setDiaries(query.data);
            }
        };

        if (ready && user) {
            fetchData(user);
        }
    }, [ready, user]);

    return (
        <main className="flex flex-col justify-center items-center h-full gap-6">
            <h1 className="text-5xl font-bold">일기 보기</h1>

            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table text-center">
                    <thead>
                        <tr>
                            <th>번호</th>
                            <th>제목</th>
                            <th>작성일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {diaries.map((value) => (
                            <tr
                                className="hover:cursor-pointer"
                                onClick={() => navigate(`/diary/${value.id}`)}
                            >
                                <th>{value.id}</th>
                                <td>{value.title}</td>
                                <td>
                                    {Temporal.Instant.from(
                                        value.created_at,
                                    ).toLocaleString(
                                        Intl.DateTimeFormat().resolvedOptions()
                                            .locale,
                                        {
                                            year: "numeric",
                                            month: "2-digit",
                                            day: "2-digit",
                                            weekday: "short",
                                            hour12: true,
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hourCycle: "h11",
                                        },
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
