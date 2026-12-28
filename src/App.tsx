import { useLayoutEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import RouteMeta from './components/route-meta'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ProcessPage from './pages/ProcessPage'
import CategoryPage from './pages/CategoryPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ResumePage from './pages/ResumePage'

/**
 * Crawlable URLs: the app is served at real paths (/about, /projects/websites/grc)
 * so canonical, sitemap and search engines point at one address per page.
 * Shared links still carry the old hash form (#/about). This moves those to the
 * real path and replaces the history entry, so the address bar and every copied
 * link agree, and the old links keep working instead of landing on the homepage.
 * Runs before the first paint, so no page is shown at the wrong address.
 */
function HashLinkRedirect() {
  const navigate = useNavigate()

  useLayoutEffect(() => {
    const hash = window.location.hash
    if (!hash.startsWith('#/')) return

    const path = hash.slice(1)
    window.history.replaceState(null, '', path)
    navigate(path, { replace: true })
  }, [navigate])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <HashLinkRedirect />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        {/* Retire the crashing all-projects grid: /projects/all redirects to /projects. */}
        <Route path="/projects/all" element={<Navigate to="/projects" replace />} />
        <Route path="/projects/:category" element={<CategoryPage />} />
        <Route path="/projects/:category/:slug" element={<ProjectDetailPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}