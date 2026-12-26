function PageTitle({ children }) {
  return (
    <h1 className="mb-8 font-display text-5xl leading-none font-black tracking-tighter motion-safe:animate-rise sm:mb-12 sm:text-8xl lg:text-9xl">
      {children}
    </h1>
  )
}

export default PageTitle
