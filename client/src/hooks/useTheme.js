import { createContext, useContext } from 'react'

export const ThemeContext = createContext(undefined)

const useTheme = () => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}

export default useTheme