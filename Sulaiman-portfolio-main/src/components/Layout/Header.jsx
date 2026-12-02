import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Container from '../common/Container'
import Flex from '../common/Flex'
import ThemeToggle from '../common/ThemeToggle'
import useAuth from '../../hooks/useAuth'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user } = useAuth()

  const allLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
    { name: 'Admin', path: '/admin', isAdmin: true },
  ]

  // Admin link শুধু তখনই দেখাবে যখন user আছে
  const navLinks = allLinks.filter((link) => !link.isAdmin || user)

  const closeMenu = () => setIsMenuOpen(false)

  const getLinkClass = (isActive, isAdmin) =>
    `font-medium transition-all duration-300 ${
      isAdmin ? 'rounded-lg border border-purple-400 px-3 py-1.5' : ''
    } ${isActive ? 'text-purple-400' : 'text-white hover:text-purple-400'}`

  return (
    <header className="bg-linear-to-r from-[#4b6cb7] to-[#182848] py-5">
      <Container>
        <Flex className="items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="text-2xl font-bold text-white" onClick={closeMenu}>
            Md Sulaiman<span className="text-purple-400">.</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => getLinkClass(isActive, link.isAdmin)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side: Mobile Menu Button + Theme Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 text-white hover:border-purple-400 hover:text-purple-400 transition"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>

            <ThemeToggle />
          </div>

        </Flex>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-5 flex flex-col gap-4 rounded-xl border border-white/20 bg-[#080B18]/40 p-5 backdrop-blur-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenu}
                className={({ isActive }) => getLinkClass(isActive, link.isAdmin)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        )}
      </Container>
    </header>
  )
}

export default Header