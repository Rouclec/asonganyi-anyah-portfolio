"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null

    const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)")
    const newTheme = savedTheme || (systemPrefersLight.matches ? "light" : "dark")
    setTheme(newTheme)
    applyTheme(newTheme)
    setMounted(true)

    if (!savedTheme) {
      const handleSystemThemeChange = (event: MediaQueryListEvent) => {
        const nextTheme = event.matches ? "light" : "dark"
        setTheme(nextTheme)
        applyTheme(nextTheme)
      }
      systemPrefersLight.addEventListener("change", handleSystemThemeChange)
      return () => systemPrefersLight.removeEventListener("change", handleSystemThemeChange)
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  const applyTheme = (newTheme: Theme) => {
    const html = document.documentElement
    if (newTheme === "dark") {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
