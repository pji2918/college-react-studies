import type { ErrorCode } from "@supabase/auth-js/src/lib/error-codes";
import { useTranslation } from "react-i18next";

export type ErrorProp = {
    error: ErrorCode | string;
};

export default function LoginErrorMessage({ error }: ErrorProp) {
    const { t } = useTranslation();
    const errorBoxClasses =
        "w-full alert alert-error alert-soft alert-vertical";

    switch (error) {
        case "이메일과 비밀번호는 필수 필드입니다.": {
            return (
                <div className={errorBoxClasses}>
                    {t("loginerror_null_field")}
                </div>
            );
        }
        case "invalid_credentials": {
            return (
                <div className={errorBoxClasses}>
                    {t("loginerror_invalid_credentials")}
                </div>
            );
        }
        case "user_already_exists": {
            return (
                <div className={errorBoxClasses}>
                    {t("loginerror_user_already_exists")}
                </div>
            );
        }
        case "signup_disabled": {
            return (
                <div className={errorBoxClasses}>
                    {t("loginerror_signup_disabled")}
                </div>
            );
        }
        default: {
            return (
                <div className={errorBoxClasses}>
                    {t("loginerror_unknown_error")}
                </div>
            );
        }
    }
}
