import { createContext, useState, useEffect } from 'react'

export const SettingsContext = createContext()

export function SettingsProvider({ children }) {
  const defaultSettings = {
    theme: 'light',
    language: 'en',
  }

  const [theme, setTheme] = useState(defaultSettings.theme)
  const [language, setLanguage] = useState(defaultSettings.language)

  // Load from localStorage when app starts
  useEffect(() => {
    const saved = localStorage.getItem('app-settings')
    if (saved) {
      const data = JSON.parse(saved)
      setTheme(data.theme)
      setLanguage(data.language)
    }
  }, [])

  // Save to localStorage when values change
  useEffect(() => {
    localStorage.setItem(
      'app-settings',
      JSON.stringify({ theme, language })
    )
  }, [theme, language])

  function resetSettings() {
    setTheme(defaultSettings.theme)
    setLanguage(defaultSettings.language)
  }

  return (
    <SettingsContext.Provider
      value={{
        theme,
        language,
        setTheme,
        setLanguage,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  )
}
