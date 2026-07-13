import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext({ lang: 'en', setLang: () => {} })

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  useEffect(() => {
    const saved = window.localStorage.getItem('lang')
    if (saved === 'en' || saved === 'hi') setLang(saved)
  }, [])

  const updateLang = (next) => {
    setLang(next)
    window.localStorage.setItem('lang', next)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang: updateLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

// Pick the string for the current language, falling back to English.
// Optionally interpolate {placeholders} with values from `vars`.
export function pick(lang, field, vars) {
  if (!field) return ''
  let str = typeof field === 'string' ? field : (field[lang] || field.en || '')
  if (vars) {
    Object.keys(vars).forEach((key) => {
      str = str.replace(new RegExp(`{${key}}`, 'g'), vars[key])
    })
  }
  return str
}
