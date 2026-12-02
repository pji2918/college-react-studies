import { useActionState, useContext, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { type User } from "@supabase/supabase-js";
import CreateErrorMessage from "../components/CreateErrorMessage";
import { useFormStatus } from "react-dom";
import { SessionContext } from "../contexts/context";
import { useNavigate, useSearchParams } from "react-router";

type FormState = {
    ok?: boolean;
    error?: string;
    value?: {
        id?: number;
        title: string;
        content: string;
    };
};

async function Submit(
    user: User | null,
    _prevState: FormState,
    formData: FormData,
): Promise<FormState> {
    const title = String(formData.get("title"));
    const content = String(formData.get("content"));

    const fail = (error: string) => ({
        ok: false,
        error,
        value: { title, content },
    });

    if (!title.trim() || !content.trim()) {
        return fail("뭐라도 좀 쓰세요.");
    }
    if (title.length > 30) {
        return fail(
            "당신의 노력은 인정합니다.\n하지만 저희는 이렇게까지 긴 제목을 바라지는 않았습니다.\n30자 이하로 작성하십시오.",
        );
    }
    if (content.length < 50) {
        return fail(
            "당신의 일기는 너무 성의가 없습니다.\n50글자 이상으로 작성하십시오.",
        );
    }
    if (!user) {
        return fail("세션이 유효하지 않습니다.");
    }

    const query = await supabase
        .schema("diary")
        .from("diaries")
        .insert({ title, content, author: user.id })
        .select()
        .single();

    if (query.error || !query.data) {
        console.error(query.error);
        return fail("알 수 없는 오류");
    }

    return { ok: true, value: { id: query.data.id, title, content } };
}

export default function CreatePage() {
    const { user, ready } = useContext(SessionContext);
    const navigate = useNavigate();
    const [params] = useSearchParams();

    useEffect(() => {
        if (ready && !user) {
            navigate("/login");
        }
    }, [ready, user, navigate]);

    const [state, formAction] = useActionState(
        (prev: FormState, formData: FormData) => Submit(user, prev, formData),
        { value: { title: params.get("title") ?? "", content: "" } },
    );

    useEffect(() => {
        if (state.value && state.value.id) {
            navigate(`/diary/${state.value.id}`);
        }
    }, [navigate, state]);

    return (
        <main className="flex flex-col justify-center items-center h-full gap-6">
            <h1 className="text-5xl font-bold">일기 쓰기</h1>

            <form
                className="flex flex-col justify-center items-start gap-5 w-2/3"
                action={formAction}
            >
                {state.error && <CreateErrorMessage message={state.error} />}
                <div className="w-full flex flex-col gap-3">
                    <label htmlFor="title" className="font-bold">
                        제목
                    </label>
                    <input
                        required
                        className="input w-full"
                        type="text"
                        name="title"
                        maxLength={30}
                        id="title"
                        defaultValue={state.value?.title}
                        placeholder="제목을 작성하세요..."
                    />
                </div>
                <div className="w-full flex flex-col gap-3">
                    <label htmlFor="content" className="font-bold">
                        내용
                    </label>
                    <textarea
                        required
                        className="resize-none textarea w-full"
                        rows={10}
                        name="content"
                        id="content"
                        defaultValue={state.value?.content}
                        placeholder="일기 내용을 작성하세요..."
                    ></textarea>
                </div>

                <SubmitButton />
            </form>
        </main>
    );
}
function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            disabled={pending}
            type="submit"
            className="btn btn-primary btn-block"
        >
            {pending ? "저장 중..." : "저장"}
        </button>
    );
}
