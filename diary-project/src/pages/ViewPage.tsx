import { useContext, useEffect, useState } from "react";
import { SessionContext } from "../contexts/context";
import { Link, useNavigate, useParams } from "react-router";
import type { Diary } from "../types/diary";
import { supabase } from "../lib/supabase";
import NotFound from "./NotFound";

function ViewSkeleton() {
    return (
        <main
            aria-busy="true"
            className="flex flex-col justify-center sm:items-start h-full gap-6 p-10 max-sm:items-center"
        >
            <div className="skeleton h-9 w-1/3" />
            <div className="skeleton w-full h-3/4" />
            <div className="skeleton h-10 w-20 max-sm:w-full" />
        </main>
    );
}

export default function ViewPage() {
    const { ready, user } = useContext(SessionContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const [diary, setDiary] = useState<Diary | null>(null);
    const [pending, setPending] = useState(true);

    useEffect(() => {
        const fetchDiary = async () => {
            if (!ready) {
                return;
            }
            try {
                if (!user) {
                    console.warn("401");
                    navigate("/login");
                    return;
                }
                if (!id || !Number.isSafeInteger(Number(id.trim()))) {
                    console.warn(`400: ${id}`);
                    return;
                }

                const query = await supabase
                    .schema("diary")
                    .from("diaries")
                    .select()
                    .eq("id", Number(id.trim()))
                    .limit(1)
                    .single();

                if (!query.data || query.data.author !== user.id) {
                    console.warn("404 || 403");
                    return;
                }

                setDiary(query.data);
            } finally {
                setPending(false);
            }
        };

        fetchDiary();
    }, [id, navigate, ready, user]);

    if (!ready || pending) {
        return <ViewSkeleton />;
    }
    if (!diary) {
        return <NotFound />;
    }

    return (
        <main className="flex flex-col justify-center sm:items-start h-full gap-6 p-10 max-sm:items-center">
            <h1 className="text-3xl font-bold">{diary.title}</h1>
            <textarea
                readOnly
                className="w-full h-3/4 textarea resize-none"
                value={diary.content}
            ></textarea>
            <Link className="btn btn-neutral max-sm:w-full" to="/diaries">
                목록
            </Link>
        </main>
    );
}
