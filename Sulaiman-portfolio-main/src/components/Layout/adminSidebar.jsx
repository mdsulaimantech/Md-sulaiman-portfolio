import { NavLink } from 'react-router-dom'
import { navItems } from './adminNavItems'

const adminSidebar = () => {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col surface-bg border-r theme-border p-6">
      <p className="text-xl font-bold main-text mb-10">
        Admin<span className="text-purple-500">.</span>
      </p>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) =>
              `px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'muted-text hover:text-purple-400'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/" className="mt-auto px-4 py-3 muted-text hover:text-purple-400 transition">
        ← View Site
      </NavLink>
    </aside>
  )
}

export default adminSidebar