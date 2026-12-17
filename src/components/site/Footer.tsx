import Link from 'next/link'
import { SITE_NAME } from '@/content/campus-cycle'

export function Footer() {
  return (
    <footer className="sh-footer">
      <div className="sh-footer-inner">
        <section aria-labelledby="footer-name" className="sh-footer-brand">
          <h2 id="footer-name">{SITE_NAME}</h2>
          <p>A quiet place for your next study session. A made-up project for Creating Value with Websites at Ghent University.</p>
          <Link href="/rooms" className="sh-button sh-button-light">
            See the study rooms <span aria-hidden="true">→</span>
          </Link>
        </section>
        <nav aria-labelledby="footer-discover">
          <h2 id="footer-discover">Study</h2>
          <ul>
            <li><Link href="/rooms">Study rooms</Link></li>
            <li><Link href="/how-it-works">How it works</Link></li>
            <li><Link href="/opening-hours">Opening hours</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-info">
          <h2 id="footer-info">Information</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </nav>
        {/* Laat "Team code: T05-P266." letterlijk staan: de cursuscheck zoekt ernaar. */}
        <p className="sh-footer-bottom">
          Student project · No real bookings, please use made-up details only. Team code: T05-P266.
        </p>
      </div>
    </footer>
  )
}
