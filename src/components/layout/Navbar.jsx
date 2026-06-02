import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/whatsapp'
import logo from '../../assets/logo_hor.webp'

const navLinks = [
  { to: '/', label: 'Início' },
  { to: '/quem-somos', label: 'Quem Somos' },
  { to: '/a-chapada-diamantina', label: 'A Chapada' },
  { to: '/roteiros', label: 'Roteiros' },
  { to: '/pacotes', label: 'Pacotes' },
  { to: '/transfer', label: 'Transfer' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container flex items-center justify-between h-20" aria-label="Navegação principal">
        <Link to="/" onClick={closeMenu} aria-label="Ir para a página inicial">
          <img src={logo} alt="Chapada e Cia Ecoturismo" className="h-12 w-auto" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors relative pb-1 ${
                  scrolled
                    ? 'text-gray-700 hover:text-brand-green'
                    : 'text-white hover:text-brand-green-light'
                } ${
                  isActive
                    ? 'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full ' +
                      (scrolled ? 'after:bg-brand-green' : 'after:bg-brand-green-light')
                    : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale conosco pelo WhatsApp"
            className="bg-brand-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green-light transition-colors"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-md"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className={scrolled ? 'text-gray-700' : 'text-white'} size={24} />
          ) : (
            <Menu className={scrolled ? 'text-gray-700' : 'text-white'} size={24} />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-white border-t border-gray-100 shadow-lg transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `py-3 px-2 border-b border-gray-100 text-base font-medium transition-colors ${
                  isActive ? 'text-brand-green font-semibold' : 'text-gray-700 hover:text-brand-green'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-3 bg-brand-green text-white px-5 py-3 rounded-full text-center font-semibold hover:bg-brand-green-light transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </header>
  )
}
