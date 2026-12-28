import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Work', path: '/projects' },
  { label: 'AI and Automations', path: '/projects/ai' },
  { label: 'In-House Products', path: '/projects/products' },
  { label: 'Brand Identity', path: '/projects/brand-identity' },
  { label: 'Presentation Design', path: '/projects/presentation-design' },
  { label: 'Social Media', path: '/projects/social-media' },
  { label: 'Websites', path: '/projects/websites' },
  { label: 'About', path: '/about' },
  { label: 'Process', path: '/process' },
  { label: 'Resume', path: '/resume' },
]

const STAGGER_DELAYS = [100, 160, 220, 280, 340, 400, 460, 520, 580, 640]

function isNavActive(base: string, pathname: string): boolean {
  if (base === '/projects') {
    return pathname === '/projects'
  }
  if (base.startsWith('/projects/')) {
    return pathname === base || pathname.startsWith(base + '/')
  }
  return pathname === base
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuTriggerRef = useRef<HTMLButtonElement>(null)

  // Escape closes the mobile menu; focus returns to the toggle when it closes.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => {
    setMenuOpen(false)
    menuTriggerRef.current?.focus()
  }

  return (
    <>
      <nav className="flex items-center justify-between py-6">
        <Link to="/" className="text-base font-semibold tracking-wide lg:text-sm xl:text-base py-1">RAQEEB HUSSAIN</Link>

        <ul className="hidden gap-2.5 text-[11px] tracking-wide uppercase lg:flex xl:gap-4 xl:text-xs">
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.path, location.pathname)
            return (
              <li key={link.path} className="relative">
                {active ? (
                  <span
                    aria-current="page"
                    className="inline-block py-2 underline underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    to={link.path}
                    className="inline-block py-2 opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        <button
          ref={menuTriggerRef}
          className="p-2 transition-opacity hover:opacity-70 lg:hidden"
          onClick={openMenu}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        inert={!menuOpen}
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-base font-semibold tracking-wide py-2">
            RAQEEB HUSSAIN
          </Link>
          <button
            className="p-2 transition-opacity hover:opacity-70"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <ul className="flex flex-1 flex-col items-center justify-center gap-8 uppercase">
          {NAV_LINKS.map((link, i) => {
            const active = isNavActive(link.path, location.pathname)
            return (
              <li key={link.path}>
                {active ? (
                  <span
                    className="inline-block py-1 text-2xl tracking-widest underline underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-2xl tracking-widest transition-opacity hover:opacity-70"
                    style={{ transitionDelay: `${STAGGER_DELAYS[i] || 0}ms` }}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4 border-t border-white/10">
      <p className="text-xs text-white/70">
        Available for freelance, contract and full-time opportunities. {' '}
        <a href="mailto:raqeebsyed0@gmail.com" className="text-red-500 transition-colors hover:text-red-400">Let's talk</a>.{' '}
        <a href="/assets/resume/raqeeb-hussain-resume.pdf" download className="underline underline-offset-4 decoration-white/30 transition-colors hover:text-white">Download resume (PDF)</a>
      </p>
      <p className="text-xs text-white/70 sm:text-right">
        Brand Identity &bull; Presentations &bull; Social Media &bull; Websites &bull; AI and Automations &bull; In-House Products
      </p>
    </footer>
  )
}
