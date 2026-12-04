import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Clock, ScrollProgress } from './Motion'
import { DossierHud } from './Hud'
import { initSmoothScroll, scrollToTarget } from '../lib/smoothScroll'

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

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

type PageMeta = {
  title?: string
  description?: string
  /** Rota yolu; verilmezse mevcut konum kullanılır. */
  path?: string
  type?: string
  noindex?: boolean
}

/** Başlık, açıklama, canonical ve Open Graph etiketlerini rota başına günceller. */
export function usePageMeta({ title, description, path, type = 'website', noindex = false }: PageMeta) {
  useEffect(() => {
    const resolvedTitle = title || DEFAULT_TITLE
    document.title = resolvedTitle

    const canonical = `${window.location.origin}${path ?? window.location.pathname}`

    if (description) setMeta('name', 'description', description)
    setMeta('property', 'og:title', resolvedTitle)
    if (description) setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:type', type)
    setMeta('name', 'twitter:title', resolvedTitle)
    if (description) setMeta('name', 'twitter:description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove()
    } else {
      setLink('canonical', canonical)
    }
  }, [title, description, path, type, noindex])
}

function Header() {
  const { pathname, hash } = useLocation()
  const onHome = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Hash değişimi de menüyü kapatır: ana sayfada bölüm linkleri pathname'i değiştirmez.
  useEffect(() => setMenuOpen(false), [pathname, hash])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const sectionActive = (section: string) => onHome && hash === `#${section}`
  const researchActive = pathname === '/blog' || pathname.startsWith('/blog/')
  const activeClass = (active: boolean) => (active ? 'is-active' : undefined)
  const activeCurrent = (active: boolean) => (active ? ('location' as const) : undefined)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 28)
      const delta = y - last
      if (menuOpen) {
        setHidden(false)
      } else if (delta > 4) {
        // Aşağı: menüyü gizle.
        setHidden(y > 520)
      } else if (delta < -8) {
        // Yukarı: geri getir.
        setHidden(false)
      }
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  const className = [
    'nav-wrap',
    scrolled ? 'is-scrolled' : '',
    menuOpen ? 'is-open' : '',
    hidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={className}>
        <Link className="wordmark" to="/" aria-label="Ana sayfa">
          l1sec<span className="accent">/</span>
        </Link>

        <nav
        id="site-nav"
        className={menuOpen ? 'nav-links is-open' : 'nav-links'}
        aria-label="Ana menü"
      >
        <Link
          to={onHome ? '#about' : '/#about'}
          onClick={closeMenu}
          className={activeClass(sectionActive('about'))}
          aria-current={activeCurrent(sectionActive('about'))}
        >
          Hakkımda
        </Link>
        <Link
          to={onHome ? '#work' : '/#work'}
          onClick={closeMenu}
          className={activeClass(sectionActive('work'))}
          aria-current={activeCurrent(sectionActive('work'))}
        >
          Projeler
        </Link>
        <Link
          to="/blog"
          onClick={closeMenu}
          className={activeClass(researchActive)}
          aria-current={activeCurrent(researchActive)}
        >
          Araştırma
        </Link>
        <Link
          className="nav-cta"
          to={onHome ? '#contact' : '/#contact'}
          onClick={closeMenu}
          aria-current={activeCurrent(sectionActive('contact'))}
        >
          İletişim <ArrowIcon diagonal />
        </Link>
      </nav>

      <button
        type="button"
        className="menu-button"
        onClick={() => setMenuOpen((value) => !value)}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
      >
        <span />
        <span />
      </button>
      </header>

      {/* Menü gizlendiğinde sahne göstergesi onun yerini alır. */}
      <DossierHud visible={hidden && !menuOpen} />
    </>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-big">
            l1sec<span className="accent">/</span>
          </div>
          <p className="footer-note">
            Bağımsız güvenlik araştırmacısı. Sistemlerin nasıl kırıldığını anlamak, daha
            dayanıklı olanları inşa etmek için.
          </p>
        </div>

        <div className="footer-col">
          <h4>Harita</h4>
          <Link to="/#about">Hakkımda</Link>
          <Link to="/#work">Projeler</Link>
          <Link to="/blog">Araştırma</Link>
          <Link to="/#contact">İletişim</Link>
        </div>

        <div className="footer-col">
          <h4>Bağlantı</h4>
          <a href="https://github.com/l1secx" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://x.com/l1secc" target="_blank" rel="noreferrer">X / Twitter</a>
          <a href="https://instagram.com/l1sec" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Abdulkerem Demir — İstanbul</span>
        <span>
          Yerel saat <b><Clock /></b>
        </span>
        <a className="to-top" href="#top" aria-label="Sayfa başına dön">
          <ArrowIcon />
        </a>
      </div>
    </footer>
  )
}

export function Layout() {
  const location = useLocation()

  useEffect(() => initSmoothScroll(), [])

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      // Rota değişiminde bölüm bir sonraki karede kesinleşir; o zaman ölç.
      let inner = 0
      const outer = window.requestAnimationFrame(() => {
        inner = window.requestAnimationFrame(() => {
          const element = document.getElementById(id)
          if (element) scrollToTarget(element)
        })
      })
      return () => {
        window.cancelAnimationFrame(outer)
        window.cancelAnimationFrame(inner)
      }
    }
    scrollToTarget(0, true)
  }, [location])

  return (
    <div className="site-shell">
      <ScrollProgress />
      <Header />
      <div className="route" key={location.pathname}>
        <Outlet />
      </div>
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
