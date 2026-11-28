import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

export function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? (
        <path d="M7 17 17 7M8 7h9v9" />
      ) : (
        <path d="M5 12h14m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

const DEFAULT_TITLE = 'Abdulkerem Demir — Güvenlik Araştırmacısı'

function Header() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="nav-wrap">
      <Link className="wordmark" to="/" aria-label="Ana sayfa">
        l1sec<span className="accent">/</span>
      </Link>

      <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Ana menü">
        <Link to={onHome ? '#about' : '/#about'} onClick={closeMenu}>Hakkımda</Link>
        <Link to={onHome ? '#work' : '/#work'} onClick={closeMenu}>Projeler</Link>
        <Link to="/blog" onClick={closeMenu}>Araştırma</Link>
        <Link className="nav-cta" to={onHome ? '#contact' : '/#contact'} onClick={closeMenu}>
          İletişim <ArrowIcon diagonal />
        </Link>
      </nav>

      <button
        className="menu-button"
        onClick={() => setMenuOpen((value) => !value)}
        aria-expanded={menuOpen}
        aria-label="Menüyü aç veya kapat"
      >
        <span />
        <span />
      </button>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <Link className="wordmark" to="/">l1sec<span className="accent">/</span></Link>
      <p>Abdulkerem Demir — Güvenlik Araştırmacısı</p>
      <p>© {new Date().getFullYear()} İstanbul</p>
    </footer>
  )
}

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location])

  return (
    <div className="site-shell">
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE
  }, [title])
}

export const pageTitleSuffix = DEFAULT_TITLE
