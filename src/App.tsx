import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Chrome'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import PostPage from './pages/PostPage'
import NotFoundPage from './pages/NotFoundPage'

// GitHub Pages serves public/404.html for unknown paths; that page redirects
// here with ?p=/original/path. Restore it before React Router mounts.
function restoreRedirectedPath() {
  const target = new URLSearchParams(window.location.search).get('p')
  if (!target) return

  const path = target.startsWith('/') ? target : `/${target}`
  window.history.replaceState(null, '', path)
}

restoreRedirectedPath()

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
