import { useId } from 'react'

// `registration` is the object returned by React Hook Form's register()
function FormField({ label, error, registration, multiline = false, rows = 4, large = false }) {
  const id = useId()
  const errorId = `${id}-error`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      <Control
        id={id}
        rows={multiline ? rows : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`block w-full rounded-2xl border-2 bg-ink px-5 py-4 text-white transition-colors focus:border-lime focus:outline-none ${
          large ? 'font-display text-xl font-bold sm:text-2xl' : 'text-lg'
        } ${
          error ? 'border-pink' : 'border-line'
        }`}
        {...registration}
      />
      {error && (
        <p id={errorId} className="mt-2 font-medium text-pink">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default FormField
