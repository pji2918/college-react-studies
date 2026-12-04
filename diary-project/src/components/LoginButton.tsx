import { useFormStatus } from "react-dom";
import { useTranslation } from "react-i18next";

type LoginButtonProp = {
    loginRegisterText: "로그인" | "회원가입" | "login" | "register" | string;
};

export default function LoginButton({ loginRegisterText }: LoginButtonProp) {
    const { pending } = useFormStatus();
    const { t } = useTranslation();

    return (
        <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={pending}
        >
            {!pending
                ? loginRegisterText
                : t("loginpage_loading", { type: loginRegisterText })}
        </button>
    );
}
