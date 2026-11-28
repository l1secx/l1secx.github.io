import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rehypeSanitize from 'rehype-sanitize'
import { ArrowIcon, usePageTitle } from '../components/Chrome'
import { getPost, formatDate } from '../blog/posts'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined
  usePageTitle(post ? `${post.title} — l1sec/` : 'Bulunamadı — l1sec/')

  if (!post) return <NotFoundPage />

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="section-label light">
            <span>04</span>
            {formatDate(post.date)} — {post.readingMinutes} dk okuma
          </div>
          <h1 className="page-title post-title">{post.title}</h1>
          {post.summary && <p className="page-sub">{post.summary}</p>}
        </div>
      </section>

      <article className="post section">
        <div className="post-body">
          <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{post.body}</ReactMarkdown>
        </div>
        <Link className="text-link post-back" to="/blog">
          Tüm yazılar <ArrowIcon />
        </Link>
      </article>
    </main>
  )
}
