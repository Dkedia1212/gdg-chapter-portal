import { Link } from 'react-router'

export default function Navbar({
  isSidebarOpen,
  onToggleSidebar,
  theme,
  onToggleTheme,
}) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-neutral-divider bg-neutral-surface px-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isSidebarOpen}
          aria-controls="app-sidebar"
          className="shrink-0 rounded-md p-2 text-neutral-text hover:bg-neutral-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus md:hidden"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={isSidebarOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
        <Link
          to="/"
          className="text-section-heading font-semibold truncate rounded-sm text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus"
        >
          GDG Chapter Portal
        </Link>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${nextTheme} mode`}
          aria-pressed={theme === 'dark'}
          title={`Switch to ${nextTheme} mode`}
          className="rounded-md p-2 text-neutral-muted hover:bg-neutral-subtle hover:text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus"
        >
          {theme === 'dark' ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                strokeLinecap="round"
                d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"
              />
            </svg>
          )}
        </button>
        <Link
          to="/profile"
          className="text-small-label font-semibold rounded-md px-3 py-1.5 text-neutral-muted hover:bg-neutral-subtle hover:text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus"
        >
          Profile
        </Link>
      </div>
    </header>
  )
}
