import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { createPortal } from 'react-dom'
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
  const menuRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef(false)

  // Escape closes the mobile menu. While it is open, Tab is trapped inside
  // it and the page behind the overlay is inert, so keyboard and screen-reader
  // users cannot reach the page under the dialog. Focus moves into the menu on
  // open and back to the toggle on close.
  useEffect(() => {
    if (!menuOpen) return
    const root = document.getElementById('root')
    if (root) root.inert = true
    const menu = menuRef.current
    if (menu) menu.focus()
    return () => {
      if (root) root.inert = false
    }
  }, [menuOpen])

  // Returning focus to the toggle must happen after the menu has been hidden,
  // not inside the click handler, or the hidden element takes the focus back.
  useEffect(() => {
    if (menuOpen || !returnFocusRef.current) return
    returnFocusRef.current = false
    menuTriggerRef.current?.focus()
  }, [menuOpen])

  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => {
    returnFocusRef.current = true
    setMenuOpen(false)
  }

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
      return
    }
    if (event.key !== 'Tab') return
    const menu = menuRef.current
    if (!menu) return
    const focusables = Array.from(
      menu.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.getClientRects().length > 0)
    if (focusables.length === 0) {
      event.preventDefault()
      menu.focus()
      return
    }
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement
    if (active === menu) {
      event.preventDefault()
      ;(event.shiftKey ? last : first).focus()
    } else if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const menu = (
    <div
      ref={menuRef}
      id="mobile-menu"
      tabIndex={-1}
      className={`fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-md text-white flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      inert={!menuOpen}
      hidden={!menuOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      onKeyDown={onMenuKeyDown}
    >
      <div className="flex items-center justify-between px-6 py-6">
        <Link to="/" onClick={() => setMenuOpen(false)} className="text-base font-semibold tracking-wide py-2 min-h-11 min-w-11 inline-flex items-center">
          RAQEEB HUSSAIN
        </Link>
        <button
          className="min-h-11 min-w-11 p-2 transition-opacity hover:opacity-70"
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
  )

  return (
    <>
      <nav className="flex items-center justify-between py-6">
        <Link to="/" className="text-base font-semibold tracking-wide lg:text-sm xl:text-base py-1 min-h-11 min-w-11 inline-flex items-center">RAQEEB HUSSAIN</Link>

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
          className="min-h-11 min-w-11 p-2 transition-opacity hover:opacity-70 lg:hidden"
          onClick={openMenu}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Portaled out of the page root so the root can be inert while the
          menu is open without trapping the menu itself. */}
      {createPortal(menu, document.body)}
    </>
  )
}

export function Footer() {
  return (
    <footer className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4 border-t border-white/10">
      <p className="text-xs text-white/70">
        Available for freelance, contract and full-time opportunities. {' '}
        <a href="mailto:raqeebsyed0@gmail.com" className="inline-flex min-h-6 items-center text-red-500 transition-colors hover:text-red-400">Let's talk</a>.{' '}
        <a href="/assets/resume/raqeeb-hussain-resume.pdf" download className="inline-flex min-h-6 items-center underline underline-offset-4 decoration-white/30 transition-colors hover:text-white">Download resume (PDF)</a>
      </p>
      <p className="text-xs text-white/70 sm:text-right">
        Brand Identity &bull; Presentations &bull; Social Media &bull; Websites &bull; AI and Automations &bull; In-House Products
      </p>
    </footer>
  )
}
