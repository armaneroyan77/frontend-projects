import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 ${
    isActive ? 'bg-lime text-ink' : 'text-white hover:bg-white/15'
  }`

function Layout() {
  return (
    <div className="min-h-screen bg-ink text-white antialiased">
      <header className="[view-transition-name:site-header] sticky top-0 z-20 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link
            to="/"
            viewTransition
            className="font-display text-xl font-black tracking-tight focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            blog<span className="text-tangerine">*</span>
          </Link>
          <nav className="flex gap-1 rounded-full bg-panel p-1">
            <NavLink to="/" end viewTransition className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/add-post" viewTransition className={linkClass}>
              Add post
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
        <Outlet />
      </main>
      {/* New pages open at the top; Back returns to the old position */}
      <ScrollRestoration />
    </div>
  )
}

export default Layout
