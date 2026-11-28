import { Link } from 'react-router-dom'
import { ArrowIcon, usePageTitle, pageTitleSuffix } from '../components/Chrome'
import { posts, formatDate } from '../blog/posts'

export default function BlogPage() {
  usePageTitle(`Araştırma Günlüğü — ${pageTitleSuffix}`)

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>04</span>
            Araştırma günlüğü
          </div>
          <h1 className="page-title">Notlar.<br /><em>Deneyler.</em><br />Bulgular.</h1>
          <p className="page-sub">
            CTF çözümleri, web güvenliği deneyleri, tersine mühendislik ve Linux notları.
          </p>
        </div>
      </section>

      <section className="blog-list section" aria-label="Yazı listesi">
        {posts.length === 0 && <p className="blog-empty">Henüz yazı yok. Çok yakında.</p>}
        {posts.map((post, index) => (
          <Link to={`/blog/${post.slug}`} className="post-row" key={post.slug}>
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
            <span className="row-arrow"><ArrowIcon diagonal /></span>
          </Link>
        ))}
      </section>
    </main>
  )
}
