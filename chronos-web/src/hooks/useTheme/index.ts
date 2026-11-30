import { use } from 'react'
import { ThemeContext } from '@/contexts/theme/context'

export function useTheme() {
  const context = use(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  const { theme, setTheme } = context

  return {
    theme,
    toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
  }
}
