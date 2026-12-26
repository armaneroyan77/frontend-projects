import type { User } from "../helpers/types"

const tones = [
    "bg-emerald-100 text-emerald-900",
    "bg-sky-100 text-sky-900",
    "bg-amber-100 text-amber-900",
    "bg-rose-100 text-rose-900",
    "bg-teal-100 text-teal-900",
    "bg-stone-200 text-stone-800",
]

export const Avatar: React.FC<{ user: User }> = ({ user }) => {
    // the same user always gets the same color
    const hash = [...user.id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

    return (
        <span
            aria-hidden="true"
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold uppercase ${tones[hash % tones.length]}`}
        >
            {user.name.charAt(0)}{user.surname.charAt(0)}
        </span>
    )
}
