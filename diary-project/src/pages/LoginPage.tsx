import { useContext, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router";
import type { ErrorCode } from "@supabase/auth-js/src/lib/error-codes";
import { SessionContext } from "../contexts/context";

export default function LoginPage() {
    const email = useRef("");
    const password = useRef<HTMLInputElement | null>(null);
    const [pageType, setPageType] = useState<"login" | "register">("login");
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<ErrorCode | undefined>(undefined);
    const loginRegisterText = pageType === "login" ? "로그인" : "회원가입";
    const navigate = useNavigate();
    const { user } = useContext(SessionContext);

    // 로그인되어 있으면 메인으로 이동
    if (user) {
        navigate("/");
    }

    /**
     * 로그인/회원가입 제출 처리.
     */
    const handleSubmit = async () => {
        // 로딩 상태 활성화
        setPending(true);
        // Ref로부터 인증 정보를 가져옴, 그 후 Object로 묶기
        const credentials = {
            email: email.current.trim(),
            password: password.current?.value ?? "",
        };

        // pageType에 따라 다른 처리 수행
        if (pageType === "login") {
            // Supabase 로그인 시도
            const { error } =
                await supabase.auth.signInWithPassword(credentials);
            if (!error) {
                // 성공 시 메인 페이지로 이동
                navigate("/", { replace: true });
            } else {
                // 실패 시 로깅 후 오류 상태 활성화, 메시지 표시.
                console.warn(error.code);
                if (error.code === "invalid_credentials") {
                    setError("invalid_credentials");
                }
            }
        } else {
            // Supabase 회원가입 시도
            const { error } = await supabase.auth.signUp(credentials);
            if (!error) {
                // 성공 시 메인 페이지로 이동
                navigate("/", { replace: true });
            } else {
                // 실패 시 로깅 후 오류 상태 활성화, 메시지 표시.
                console.warn(error.code);
                if (error.code === "user_already_exists") {
                    setError("user_already_exists");
                }
            }
        }
        // 성공/실패 이후 비밀번호 필드 비우기
        if (password.current) {
            password.current.value = "";
        }
        // 로딩 상태 비활성화.
        setPending(false);
    };

    return (
        <main className="flex items-center justify-center h-dvh bg-sky-100">
            {/* 로그인 폼 */}
            <form
                className="md:card max-md:w-full max-md:h-full bg-white shadow-sm min-w-96 min-h-96 p-5"
                onSubmit={async (e) => {
                    // HTML 폼 전송 이벤트를 가로채서
                    // 커스텀 이벤트로 교체
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <div className="card-body flex flex-col gap-5 justify-center items-center">
                    {/* pageType에 따라 자동으로 바뀌는 헤더 텍스트 */}
                    <h1 className="card-title text-3xl font-bold">
                        {loginRegisterText}
                    </h1>
                    {/* 오류 상태가 falsy이면 Spacer 추가 */}
                    {!error && <div className="h-1" />}

                    {/* 오류 상태가 truthy이면 오류 메시지 출력 */}
                    {error &&
                        ((error === "invalid_credentials" && (
                            <div className="w-full alert alert-error alert-soft alert-vertical">
                                이메일 또는 비밀번호가 일치하지 않습니다.
                            </div>
                        )) ||
                            (error === "user_already_exists" && (
                                <div className="w-full alert alert-error alert-soft alert-vertical">
                                    이미 존재하는 사용자입니다.
                                </div>
                            )) || (
                                <div className="w-full alert alert-error alert-soft alert-vertical">
                                    알 수 없는 오류가 발생했습니다.
                                </div>
                            ))}
                    <input
                        name="email"
                        type="email"
                        className="input w-full"
                        placeholder="이메일"
                        onChange={(e) => (email.current = e.target.value)}
                        required
                    />
                    <input
                        ref={password}
                        name="password"
                        type="password"
                        className="input w-full"
                        placeholder="비밀번호"
                        required
                    />
                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={pending}
                    >
                        {!pending
                            ? loginRegisterText
                            : `${loginRegisterText} 중...`}
                    </button>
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
