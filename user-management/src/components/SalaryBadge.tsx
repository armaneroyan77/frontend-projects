const getBand = (salary: number) => {
    if (salary >= 700000) return { label: "Senior band", tone: "bg-brand-soft text-brand-dark", dot: "bg-brand" }
    if (salary >= 500000) return { label: "Mid band", tone: "bg-sky-50 text-sky-900", dot: "bg-sky-600" }
    return { label: "Entry band", tone: "bg-amber-50 text-amber-900", dot: "bg-amber-500" }
}

export const SalaryBadge: React.FC<{ salary: number }> = ({ salary }) => {
    const { label, tone, dot } = getBand(salary)

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${tone}`}>
            <span className={`size-1.5 rounded-full ${dot}`} />
            {label}
        </span>
    )
}
