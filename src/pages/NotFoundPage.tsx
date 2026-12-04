import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/Chrome'

export default function NotFoundPage() {
  usePageMeta({
    title: 'Bulunamadı — l1sec/',
    description: 'Aradığın dosya burada değil. İz kayboldu, rota geçersiz.',
    noindex: true,
  })

  return (
    <main>
      <section className="page-hero">
        <span className="ghost-num" aria-hidden="true">404</span>
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>404</span>
            Sayfa bulunamadı
          </div>
          <h1 className="page-title">
            BÖLGE
            <br />
            <em>DIŞI.</em>
          </h1>
          <p className="page-sub">Aradığın dosya burada değil. İz kayboldu, rota geçersiz.</p>
          <Link className="text-link" to="/">
            Ana sayfaya dön
          </Link>
        </div>
      </section>
    </main>
  )
}
