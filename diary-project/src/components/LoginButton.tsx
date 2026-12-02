import { useFormStatus } from "react-dom";

type LoginButtonProp = {
    loginRegisterText: "로그인" | "회원가입";
};

export default function LoginButton({ loginRegisterText }: LoginButtonProp) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={pending}
        >
            {!pending ? loginRegisterText : `${loginRegisterText} 중...`}
        </button>
    );
}
