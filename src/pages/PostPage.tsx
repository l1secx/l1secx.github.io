import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSanitize from 'rehype-sanitize'
import { ArrowIcon, usePageMeta } from '../components/Chrome'
import { Reveal } from '../components/Motion'
import { getPost, getAdjacentPosts, formatDate, excerpt } from '../blog/posts'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  usePageMeta({
    title: post ? `${post.title} — l1sec/` : 'Bulunamadı — l1sec/',
    description: post ? post.summary || excerpt(post.body) : undefined,
    path: post && slug ? `/blog/${slug}` : undefined,
    type: 'article',
    noindex: !post,
  })

  if (!post) return <NotFoundPage />

  const { previous, next } = getAdjacentPosts(post.slug)

  return (
    <main>
      <section className="page-hero">
        <span className="ghost-num" aria-hidden="true">/</span>
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>04</span>
            {formatDate(post.date)} — {post.readingMinutes} dk okuma
          </div>
          <h1 className="page-title post-title">{post.title}</h1>
          {post.summary && <p className="page-sub">{post.summary}</p>}
          {post.tags.length > 0 && (
            <div className="tag-list" style={{ marginTop: 28 }}>
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      <article className="post section">
        <Reveal>
          <div className="post-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
              {post.body}
            </ReactMarkdown>
          </div>
        </Reveal>

        <Link className="text-link post-back" to="/blog">
          Tüm yazılar <ArrowIcon />
        </Link>

        {(previous || next) && (
          <nav className="post-nav" aria-label="Diğer yazılar">
            {previous ? (
              <Link className="post-nav-link" to={`/blog/${previous.slug}`}>
                <span className="post-nav-label">Daha yeni</span>
                <strong>{previous.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link className="post-nav-link post-nav-next" to={`/blog/${next.slug}`}>
                <span className="post-nav-label">Daha eski</span>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </article>
    </main>
  )
}
