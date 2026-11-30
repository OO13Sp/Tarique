'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'tartique-theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const syncTheme = () => {
      const currentTheme =
        document.documentElement.dataset.theme

      setTheme(currentTheme === 'dark' ? 'dark' : 'light')
    }

    syncTheme()

    window.addEventListener('storage', syncTheme)
    window.addEventListener('tartique-theme-change', syncTheme)

    return () => {
      window.removeEventListener('storage', syncTheme)
      window.removeEventListener(
        'tartique-theme-change',
        syncTheme,
      )
    }
  }, [])

  function changeTheme(nextTheme: Theme) {
    document.documentElement.dataset.theme = nextTheme

    setTheme(nextTheme)

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Theme switching still works if storage is unavailable.
    }

    window.dispatchEvent(
      new Event('tartique-theme-change'),
    )
  }

  return (
    <div
      role="group"
      aria-label="Website appearance"
      className="
        relative isolate inline-flex shrink-0
        items-center rounded-full border border-line
        bg-paper p-1
        transition-colors duration-500
      "
    >
      {/* Sliding active background */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute left-1 top-1
          size-8 rounded-full bg-ink
          transition-[transform,background-color]
          duration-500 ease-editorial
          dark:translate-x-8
        "
      />

      {/* Light theme */}

      <button
        type="button"
        onClick={() => changeTheme('light')}
        aria-label="Light theme"
        aria-pressed={theme === 'light'}
        title="Light theme"
        className="
          relative z-10 flex size-8 items-center
          justify-center rounded-full
          text-paper transition-colors duration-500
          dark:text-muted
        "
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />

          <path d="
            M12 2v2
            M12 20v2
            M4.93 4.93l1.42 1.42
            M17.65 17.65l1.42 1.42
            M2 12h2
            M20 12h2
            M4.93 19.07l1.42-1.42
            M17.65 6.35l1.42-1.42
          " />
        </svg>
      </button>

      {/* Dark theme */}

      <button
        type="button"
        onClick={() => changeTheme('dark')}
        aria-label="Dark theme"
        aria-pressed={theme === 'dark'}
        title="Dark theme"
        className="
          relative z-10 flex size-8 items-center
          justify-center rounded-full
          text-muted transition-colors duration-500
          dark:text-paper
        "
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="
            M20.985 12.486
            a9 9 0 1 1-9.473-9.472
            c.405-.022.617.46.402.803
            a6.5 6.5 0 0 0 8.268 8.268
            c.344-.215.825-.004.803.401Z
          " />
        </svg>
      </button>
    </div>
  )
}