import { formatNumber } from "../helpers/format"
import type { User } from "../helpers/types"

export const Stats: React.FC<{ users: User[] }> = ({ users }) => {
    const payroll = users.reduce((sum, user) => sum + Number(user.salary), 0)
    const average = users.length ? Math.round(payroll / users.length) : 0

    const items = [
        { label: "Team members", value: formatNumber(users.length) },
        { label: "Average salary", value: formatNumber(average), unit: "AMD" },
        { label: "Total payroll", value: formatNumber(payroll), unit: "AMD" },
    ]

    return (
        <dl className="card grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {items.map(item =>
                <div key={item.label} className="flex items-baseline justify-between gap-4 px-5 py-4 sm:block sm:px-6 sm:py-5">
                    <dt className="text-sm text-muted">{item.label}</dt>
                    <dd className="text-lg font-semibold tracking-tight tabular-nums sm:mt-1 sm:text-2xl">
                        {item.value}
                        {item.unit && <span className="ml-1.5 text-xs font-medium tracking-normal text-muted">{item.unit}</span>}
                    </dd>
                </div>
            )}
        </dl>
    )
}
