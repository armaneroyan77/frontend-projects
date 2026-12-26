function SubmitButton({ isSubmitting, children }) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="cursor-pointer rounded-full bg-lime px-8 py-4 font-display font-bold text-ink transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isSubmitting ? 'Saving...' : children}
    </button>
  )
}

export default SubmitButton
