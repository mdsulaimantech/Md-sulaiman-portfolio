
import useTheme from '../../hooks/useTheme'
import { CgDarkMode } from "react-icons/cg";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="px-3 py-2 rounded-md border border-(--portfolio-primary)  bg-white text-[#111827]"
    >
      <CgDarkMode size={15} className='' />
    </button>
  )
}

export default ThemeToggle
