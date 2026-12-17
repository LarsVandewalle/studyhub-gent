// What this is: the bottom of every page, including the site description,
// navigation links and a notice explaining that this is a fictional project.
import Link from 'next/link'
import { SITE_NAME } from '@/content/campus-cycle'

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/opening-hours', label: 'Opening hours' },
]

export function Footer() {
  return (
    <footer className="mt-section bg-blue-tint">
      <div className="mx-auto grid max-w-page gap-block px-gutter py-12 sm:grid-cols-[2fr_1fr]">
        <div className="grid content-start gap-2">
          <p className="font-heading text-xl font-black">{SITE_NAME}</p>
          <p className="max-w-[32ch] text-ink-soft">Find and book a study room in Ghent for free.</p>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-2">
          <h2 className="text-sm font-bold tracking-[0.08em] uppercase">More</h2>
          <ul className="grid gap-1">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="border-t border-line pt-6 text-sm text-ink-soft sm:col-span-2">
          {SITE_NAME} is a fictional example site for the course Building better websites. Team code: T05-P266.
        </p>
      </div>
    </footer>
  )
}