'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Study rooms' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/opening-hours', label: 'Opening hours' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

// Keeps the props (account, loggedIn) that Header.tsx passes in.
export function MainNav({ account = false, loggedIn = false }: { account?: boolean; loggedIn?: boolean }) {
  const pathname = usePathname() ?? ''
  const [open, setOpen] = useState(false)

  // Without JavaScript the whole menu stays visible; the button only appears once the page has loaded.
  // useSyncExternalStore gives false on the server and true in the browser, without an effect.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  // Close the menu when the visitor goes to another page. Updating state while rendering,
  // guarded by a comparison, is the pattern React recommends instead of an effect.
  const [previousPath, setPreviousPath] = useState(pathname)
  if (pathname !== previousPath) {
    setPreviousPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  const links = account
    ? [...LINKS, loggedIn ? { href: '/account', label: 'My bookings' } : { href: '/account/login', label: 'Log in' }]
    : LINKS

  return (
    <nav aria-label="Main navigation" className="sh-nav" data-ready={ready} data-open={open}>
      <button
        type="button"
        className="sh-nav-toggle"
        aria-expanded={open}
        aria-controls="sh-nav-list"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sh-nav-toggle-bars" aria-hidden="true" />
        {open ? 'Close menu' : 'Menu'}
      </button>
      <ul id="sh-nav-list">
        {links.map(({ href, label }) => {
          const exact = pathname === href
          const section =
            href !== '/' && (pathname.startsWith(`${href}/`) || (href === '/rooms' && pathname.startsWith('/equipment/')))
          return (
            <li key={href}>
              <Link href={href} aria-current={exact ? 'page' : section ? 'true' : undefined}>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
      {/* Fixed action button, always visible (like the booking button on splynter.be) */}
      <Link href="/rooms" className="sh-nav-cta">
        Book a room
      </Link>
    </nav>
  )
}