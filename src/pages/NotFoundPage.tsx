import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/Chrome'

export default function NotFoundPage() {
  usePageTitle('Bulunamadı — l1sec/')

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>404</span>
            Sayfa bulunamadı
          </div>
          <h1 className="page-title">BÖLGE<br /><em>DIŞI.</em></h1>
          <p className="page-sub">Aradığın dosya burada değil.</p>
          <Link className="text-link" to="/">
            Ana sayfaya dön
          </Link>
        </div>
      </section>
    </main>
  )
}
