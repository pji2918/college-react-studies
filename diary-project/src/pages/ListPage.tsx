import { useContext, useEffect, useState } from "react";
import { SessionContext } from "../contexts/context";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/auth-js";
import { useNavigate } from "react-router";
import DiaryListEntry from "../components/DiaryListEntry";
import type { Diary } from "../types/diary";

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
        <main className="flex flex-col justify-center-safe items-center h-full sm:p-10 gap-6">
            <h1 className="text-5xl font-bold">일기 보기</h1>

            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 w-3/4">
                <table className="table text-center">
                    <thead>
                        <tr>
                            <th>번호</th>
                            <th>제목</th>
                            <th className="max-sm:hidden">작성일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!ready || !diaries ? (
                            <tr className="hover:cursor-pointer hover:bg-base-200 transition-colors">
                                <th className="skeleton"></th>
                                <td className="skeleton"></td>
                                <td className="skeleton max-sm:hidden"></td>
                            </tr>
                        ) : (
                            diaries.map((value) => (
                                <DiaryListEntry
                                    key={value.id}
                                    navigate={navigate}
                                    {...value}
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
