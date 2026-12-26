export function Loading({ children = 'Loading...' }) {
  return (
    <p role="status" className="animate-pulse text-xl text-muted motion-reduce:animate-none">
      {children}
    </p>
  )
}

export function ErrorMessage({ children }) {
  return (
    <p
      role="alert"
      className="rounded-3xl bg-pink px-6 py-5 text-lg font-semibold text-ink"
    >
      {children}
    </p>
  )
}
