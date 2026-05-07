
"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  if (!mounted) {
    // Render a placeholder to avoid hydration mismatch
    return (
      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-neutral-700 bg-neutral-900 shadow-[4px_4px_#888]" />
      </div>
    )
  }

  return (
    <div className="relative">
      <label
        className={cn(
          "theme relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 bg-background shadow-[4px_4px_hsl(var(--foreground))] transition-all duration-200 active:translate-x-1 active:translate-y-1 active:shadow-none",
          "border-foreground"
        )}
        htmlFor="theme-toggle-checkbox"
      >
        <input
          type="checkbox"
          id="theme-toggle-checkbox"
          className="input absolute z-10 h-full w-full cursor-pointer opacity-0"
          onChange={toggleTheme}
          checked={theme === "dark"}
        />
        {/* Sun Icon - Visible in Light Mode */}
        <svg
          className={cn(
            "icon icon-sun absolute h-[26px] w-[26px] stroke-foreground",
            theme === 'dark' ? 'hidden' : 'block'
          )}
          fill="none"
          height={24}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width={24}
        >
          <circle cx={12} cy={12} r={5} />
          <line x1={12} x2={12} y1={1} y2={3} />
          <line x1={12} x2={12} y1={21} y2={23} />
          <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
          <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
          <line x1={1} x2={3} y1={12} y2={12} />
          <line x1={21} x2={23} y1={12} y2={12} />
          <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
          <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
        </svg>
        {/* Moon Icon - Visible in Dark Mode */}
        <svg
          className={cn(
            "icon icon-moon absolute h-[26px] w-[26px] fill-foreground",
            theme === 'light' ? 'hidden' : 'block'
          )}
          viewBox="0 0 24 24"
        >
          <path d="m12.3 4.9c.4-.2.6-.7.5-1.1s-.6-.8-1.1-.8c-4.9.1-8.7 4.1-8.7 9 0 5 4 9 9 9 3.8 0 7.1-2.4 8.4-5.9.2-.4 0-.9-.4-1.2s-.9-.2-1.2.1c-1 .9-2.3 1.4-3.7 1.4-3.1 0-5.7-2.5-5.7-5.7 0-1.9 1.1-3.8 2.9-4.8zm2.8 12.5c.5 0 1 0 1.4-.1-1.2 1.1-2.8 1.7-4.5 1.7-3.9 0-7-3.1-7-7 0-2.5 1.4-4.8 3.5-6-.7 1.1-1 2.4-1 3.8-.1 4.2 3.4 7.6 7.6 7.6z" />
        </svg>
        <span className="sr-only">Toggle theme</span>
      </label>
    </div>
  )
}
