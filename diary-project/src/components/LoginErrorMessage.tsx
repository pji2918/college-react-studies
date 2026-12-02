import type { ErrorCode } from "@supabase/auth-js/src/lib/error-codes";

export type ErrorProp = {
    error: ErrorCode | string;
};

export default function LoginErrorMessage({ error }: ErrorProp) {
    const errorBoxClasses =
        "w-full alert alert-error alert-soft alert-vertical";

    switch (error) {
        case "이메일과 비밀번호는 필수 필드입니다.": {
            return <div className={errorBoxClasses}>{error}</div>;
        }
        case "invalid_credentials": {
            return (
                <div className={errorBoxClasses}>
                    이메일 또는 비밀번호가 일치하지 않습니다.
                </div>
            );
        }
        case "user_already_exists": {
            return (
                <div className={errorBoxClasses}>
                    이미 존재하는 사용자입니다.
                </div>
            );
        }
        case "signup_disabled": {
            return (
                <div className={errorBoxClasses}>
                    지금은 신규 가입을 받지 않고 있습니다.
                </div>
            );
        }
        default: {
            return (
                <div className={errorBoxClasses}>
                    알 수 없는 오류가 발생했습니다.
                </div>
            );
        }
    }
}
