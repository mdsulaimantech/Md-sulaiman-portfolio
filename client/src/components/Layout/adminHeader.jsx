import { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/projects': 'Manage Projects',
  '/admin/add-project': 'Add New Project',
  '/admin/skills': 'Manage Skills',
  '/admin/experience': 'Manage Experience',
  '/admin/settings': 'Settings',
    '/admin/messages': 'Messages',
}

const getTitle = (pathname) => {
  if (pathname.startsWith('/admin/edit-project')) return 'Edit Project'

  return pageTitles[pathname] || 'Admin'
}

const adminHeader = ({ onMenuClick, isMenuOpen }) => {
  const { logout } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()

  const title = getTitle(location.pathname)

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <header className="flex items-center justify-between gap-3 surface-bg border-b theme-border px-4 sm:px-6 py-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open admin menu"
          aria-expanded={isMenuOpen}
          aria-controls="admin-mobile-menu"
          className="md:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
        >
          ☰
        </button>

        <h2 className="truncate text-lg font-semibold main-text">{title}</h2>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="shrink-0 px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
      >
        Logout
      </button>
    </header>
  )
}

export default adminHeader