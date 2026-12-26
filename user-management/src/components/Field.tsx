type Props = React.ComponentProps<"input"> & {
    id: string
    label: string
    error?: string
    suffix?: string
}

export const Field: React.FC<Props> = ({ id, label, error, suffix, ...inputProps }) => (
    <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
        <div className="relative">
            <input
                {...inputProps}
                id={id}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`h-11 w-full rounded-lg border bg-surface px-3.5 text-base text-ink outline-none transition duration-150 placeholder:text-muted/70 focus:ring-3 sm:text-sm ${suffix ? "pr-14" : ""} ${error
                    ? "border-danger focus:ring-danger/15"
                    : "border-line hover:border-muted/50 focus:border-brand focus:ring-brand/15"}`}
            />
            {suffix && <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-muted">{suffix}</span>}
        </div>
        {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
)
