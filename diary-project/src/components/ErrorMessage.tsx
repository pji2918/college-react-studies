import type { ErrorCode } from "@supabase/auth-js/src/lib/error-codes";

export type ErrorProp = {
    error: ErrorCode | undefined;
};

export default function ErrorMessage({ error }: ErrorProp) {
    if (!error) {
        return null;
    }

    const errorBoxClasses =
        "w-full alert alert-error alert-soft alert-vertical";
    switch (error) {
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
        default: {
            return (
                <div className={errorBoxClasses}>
                    알 수 없는 오류가 발생했습니다.
                </div>
            );
        }
    }
}
