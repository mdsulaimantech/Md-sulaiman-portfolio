import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './adminSidebar'
import AdminHeader from './adminHeader'
import AdminMobileMenu from './AdminMobileMenu'

const AdminLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const openMenu = useCallback(() => setIsMenuOpen(true), [])
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <div className="flex min-h-screen page-bg">
      <AdminSidebar />

      <AdminMobileMenu isOpen={isMenuOpen} onClose={closeMenu} />

      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader onMenuClick={openMenu} isMenuOpen={isMenuOpen} />

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout