import { Link } from 'react-router-dom'
import { ArrowIcon, usePageMeta, pageTitleSuffix } from '../components/Chrome'
import { Clock, Reveal } from '../components/Motion'
import { posts, formatDate } from '../blog/posts'

export default function BlogPage() {
  usePageMeta({
    title: `Araştırma Günlüğü — ${pageTitleSuffix}`,
    description:
      'CTF çözümleri, web güvenliği deneyleri, tersine mühendislik, Linux ve AI güvenliği üzerine araştırma notları.',
    path: '/blog',
  })

  return (
    <main>
      <section className="page-hero">
        <span className="ghost-num" aria-hidden="true">04</span>
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>04</span>
            Araştırma günlüğü
          </div>
          <h1 className="page-title">
            Notlar.
            <br />
            <em>Deneyler.</em>
            <br />
            Bulgular.
          </h1>
          <p className="page-sub">
            CTF çözümleri, web güvenliği deneyleri, tersine mühendislik ve Linux notları.
            Ham notlar, temizlenmemiş fikirler.
          </p>
          <div className="hero-meta" style={{ marginTop: 34, textAlign: 'left' }}>
            <span>Arşiv — {String(posts.length).padStart(2, '0')} kayıt</span>
            <span><b><Clock /></b></span>
          </div>
          <a className="text-link" href="/rss.xml" type="application/rss+xml">
            RSS akışı <ArrowIcon diagonal />
          </a>
        </div>
      </section>

      <section className="blog-list section" aria-label="Yazı listesi">
        {posts.length === 0 && <p className="blog-empty">Henüz yazı yok. Çok yakında.</p>}
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={Math.min(index * 60, 240)}>
            <Link to={`/blog/${post.slug}`} className="post-row">
              <span className="interest-number">{String(posts.length - index).padStart(2, '0')}</span>
              <span className="post-main">
                <h2>{post.title}</h2>
                {post.summary && <p>{post.summary}</p>}
                {post.tags.length > 0 && (
                  <span className="post-tags">{post.tags.join(' · ')}</span>
                )}
              </span>
              <span className="post-meta">
                {formatDate(post.date)}
                <i>{post.readingMinutes} dk okuma</i>
              </span>
              <span className="row-arrow">
                <ArrowIcon diagonal />
              </span>
            </Link>
          </Reveal>
        ))}
      </section>
    </main>
  )
}
