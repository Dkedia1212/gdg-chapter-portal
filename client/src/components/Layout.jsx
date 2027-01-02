import { useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // Storage can be unavailable in private browsing or restricted environments.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const close = () => setIsSidebarOpen(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')

    let savedTheme
    try {
      savedTheme = window.localStorage.getItem('theme')
    } catch {
      savedTheme = 'unavailable'
    }

    if (savedTheme === 'light' || savedTheme === 'dark') return undefined

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleThemeChange = (event) => setTheme(event.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', handleThemeChange)
    return () => mediaQuery.removeEventListener('change', handleThemeChange)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      window.localStorage.setItem('theme', nextTheme)
    } catch {
      // The theme still changes for this session when storage is unavailable.
    }
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleResize = (e) => {
      if (e.matches) setIsSidebarOpen(false)
    }
    mediaQuery.addEventListener('change', handleResize)
    return () => mediaQuery.removeEventListener('change', handleResize)
  }, [])

  useEffect(() => {
    if (!isSidebarOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsSidebarOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isSidebarOpen])

  return (
    <div className="flex min-h-screen flex-col bg-neutral-canvas text-neutral-text">
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <div className="relative flex flex-1">
        {isSidebarOpen && (
          <div
            aria-hidden="true"
            onClick={close}
            className="fixed inset-x-0 top-14 bottom-0 z-40 bg-neutral-scrim/60 md:hidden"
          />
        )}
        <Sidebar isOpen={isSidebarOpen} onClose={close} />
        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
