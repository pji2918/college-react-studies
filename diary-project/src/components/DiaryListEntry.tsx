import type { NavigateFunction } from "react-router";

type EntryProps = {
    id: number;
    title: string;
    created_at: string;
    navigate: NavigateFunction;
};

export default function DiaryListEntry({
    id,
    title,
    created_at,
    navigate,
}: EntryProps) {
    return (
        <tr
            className="hover:cursor-pointer hover:bg-base-200 transition-colors"
            onClick={() => navigate(`/diary/${id}`)}
        >
            <th>{id}</th>
            <td>{title}</td>
            <td className="max-sm:hidden">
                {Temporal.Instant.from(created_at).toLocaleString(
                    Intl.DateTimeFormat().resolvedOptions().locale,
                    {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        weekday: "short",
                        hour12: true,
                        hour: "2-digit",
                        minute: "2-digit",
                    },
                )}
            </td>
        </tr>
    );
}
