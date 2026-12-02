import { useActionState, useContext, useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router";
import type { ErrorCode } from "@supabase/auth-js/src/lib/error-codes";
import { SessionContext } from "../contexts/context";
import LoginButton from "../components/LoginButton";
import LoginErrorMessage from "../components/LoginErrorMessage";

type PageType = "login" | "register";
type FormState = {
    ok?: boolean;
    error?: ErrorCode | string;
};

/**
 * 로그인/회원가입 제출 처리.
 */
async function handleSubmit(
    _prevState: FormState,
    formData: FormData,
): Promise<FormState> {
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const pageType = String(formData.get("pageType"));

    if (!email || !password || !email.trim()) {
        return { ok: false, error: "이메일과 비밀번호는 필수 필드입니다." };
    }

    // Ref로부터 인증 정보를 가져옴, 그 후 Object로 묶기
    const credentials = {
        email: email.toString().trim(),
        password: password.toString(),
    };

    // pageType에 따라 다른 처리 수행
    if (pageType === "login") {
        // Supabase 로그인 시도
        const { error } = await supabase.auth.signInWithPassword(credentials);
        if (error) {
            // 실패 시 로깅 후 오류 상태 활성화, 메시지 표시.
            console.warn(error.code);
            if (error.code === "invalid_credentials") {
                return {
                    ok: false,
                    error: error.code,
                };
            }
        }
    } else {
        // Supabase 회원가입 시도
        const { error } = await supabase.auth.signUp(credentials);
        if (error) {
            // 실패 시 로깅 후 오류 상태 활성화, 메시지 표시.
            console.warn(error.code);
            if (error.code === "user_already_exists") {
                return {
                    ok: false,
                    error: error.code,
                };
            }
        }
    }
    return { ok: true };
}

export default function LoginPage() {
    const [pageType, setPageType] = useState<PageType>("login");
    const loginRegisterText = pageType === "login" ? "로그인" : "회원가입";
    const navigate = useNavigate();
    const { ready, user } = useContext(SessionContext);

    const [state, formAction] = useActionState(handleSubmit, {});

    // 로그인되어 있으면 메인으로 이동
    if (ready && user) {
        navigate("/");
    }

    return (
        <main className="flex items-center justify-center h-dvh bg-sky-100 dark:bg-sky-950">
            {/* 로그인 폼 */}
            <form
                action={formAction}
                className="md:card max-md:w-full max-md:h-full bg-base-100 shadow-sm min-w-96 min-h-96 p-5"
            >
                <input type="hidden" name="pageType" value={pageType} />
                <div className="card-body flex flex-col gap-5 justify-center items-center">
                    {/* pageType에 따라 자동으로 바뀌는 헤더 텍스트 */}
                    <h1 className="card-title text-3xl font-bold">
                        {loginRegisterText}
                    </h1>
                    {/* 오류 상태가 falsy이면 Spacer 추가 */}
                    {!state.error && <div className="h-1" />}

                    {/* 오류 상태가 truthy이면 오류 메시지 출력 */}
                    {state.error && <LoginErrorMessage error={state.error} />}
                    <input
                        name="email"
                        type="email"
                        className="input w-full"
                        placeholder="이메일"
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        className="input w-full"
                        placeholder="비밀번호"
                        required
                    />
                    <LoginButton loginRegisterText={loginRegisterText} />
                    {/* pageType에 따라 자동으로 바뀌는 메시지 2 */}
                    {pageType === "login" ? (
                        <div>
                            계정이 없으신가요?{" "}
                            <span
                                className="hover:cursor-pointer text-primary"
                                onClick={() => setPageType("register")}
                            >
                                회원가입
                            </span>
                        </div>
                    ) : (
                        <div>
                            계정이 있으신가요?{" "}
                            <span
                                className="hover:cursor-pointer text-primary"
                                onClick={() => setPageType("login")}
                            >
                                로그인
                            </span>
                        </div>
                    )}
                </div>
            </form>
        </main>
    );
}
