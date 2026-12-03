import { useContext } from "react";
import { SessionContext } from "../contexts/context";
import { Link, useNavigate } from "react-router";

export default function MainPage() {
    const { ready, user } = useContext(SessionContext);
    const currentHour = Temporal.Now.zonedDateTimeISO().hour;
    const navigate = useNavigate();

    if (ready && user) {
        return (
            <main className="flex flex-col gap-8 justify-center max-sm:items-center sm:items-start text-center h-full p-8">
                <h1 className="sm:text-4xl font-bold text-justify">
                    {currentHour <= 9
                        ? "좋은 아침이에요! 커피 한 잔과 함께 어제를 돌아보는 것은 어떨까요?"
                        : currentHour <= 14
                          ? "점심 맛있게 드세요!"
                          : "하루를 마무리하며, 일기 한 장 어떠세요?"}
                </h1>
                <form
                    className="flex flex-col justify-start items-start w-full gap-5"
                    action={(formData) =>
                        navigate(`/diary?title=${formData.get("title")}`)
                    }
                >
                    <input
                        required
                        className="input input-xl max-sm:w-full sm:w-3/4"
                        type="text"
                        name="title"
                        maxLength={50}
                        placeholder="일기 제목 입력..."
                    />
                    <button
                        className="btn btn-primary btn-xl max-sm:btn-block"
                        type="submit"
                    >
                        일기 쓰기!
                    </button>
                </form>
            </main>
        );
    } else {
        return (
            <main className="flex flex-col gap-8 justify-center items-center text-center h-full">
                <h1 className="text-5xl font-bold">일기</h1>
                <p className="text-balance md:max-w-lg">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Incidunt accusamus ipsa beatae facere! Ipsa obcaecati,
                    quaerat excepturi quis neque necessitatibus nihil facilis
                    aut sapiente illo adipisci eaque corrupti corporis
                    voluptatem.
                </p>
                <Link to="/login" className="btn btn-primary btn-lg">
                    로그인하여 일기 작성 시작하기
                </Link>
            </main>
        );
    }
}
