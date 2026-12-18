import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// Drie situaties uit het leven van een student. Elke situatie opent het filter
// met de voorziening die erbij past. Controleer dat de slugs overeenkomen met de
// Equipment-records in het CMS (fase 6.7).
const SITUATIONS = [
  {
    question: 'Working on a group project?',
    text: 'You want to split the tasks and sketch out the planning together. Pick a room with a whiteboard so everyone sees the same overview.',
    facility: 'whiteboard',
    action: 'Show rooms with a whiteboard',
  },
  {
    question: 'Rehearsing a presentation?',
    text: 'Next week you present in front of the class. Practise on a big screen first and check together whether your slides are clear.',
    facility: 'presentation-screen',
    action: 'Show rooms with a presentation screen',
  },
  {
    question: 'Just need to get work done?',
    text: 'Finishing a chapter or updating your notes, with your laptop plugged in. A small room with power outlets is all you need.',
    facility: 'power-outlets',
    action: 'Show rooms with power outlets',
  },
] as const

function Sparkle({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  )
}

export default async function HomePage() {
  const payload = await getPayload({ config })
  const [pages, media, spaces, facilities] = await Promise.all([
    payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1, depth: 0 }),
    payload.find({ collection: 'media', where: { filename: { contains: 'studyhub-home' } }, limit: 1, depth: 0 }),
    payload.find({ collection: 'clinics', sort: 'capacity', limit: 6, depth: 1, joins: false }),
    payload.find({ collection: 'equipment', sort: 'name', limit: 12, depth: 0, joins: false }),
  ])
  const home = pages.docs[0]
  const photo = imageFrom(media.docs[0])
  const rooms = spaces.docs
  const capacities = rooms.map((room) => room.capacity).filter((value): value is number => typeof value === 'number')
  const largest = capacities.length ? Math.max(...capacities) : undefined
  const existingSlugs = new Set(facilities.docs.map((item) => item.slug))
  const situations = SITUATIONS.filter((item) => existingSlugs.has(item.facility))

  return (
    <div className="sh-home">
      {/* 1. Hero: wat kan je hier doen, en waar begin je? */}
      <section className="sh-hero" aria-labelledby="home-title">
        <div className="sh-hero-copy">
          <Sparkle className="sh-deco sh-deco-a" />
          <p className="sh-eyebrow">Study rooms in Ghent</p>
          <h1 id="home-title">{home?.title || 'A place to focus.'}</h1>
          <p className="sh-lead">
            {home?.intro || 'Studying on your own or working on a group project? Choose a room that suits you and book a free hour.'}
          </p>
          <div className="sh-actions">
            <Link href="/rooms" className="sh-button">
              Find a study room <span aria-hidden="true">→</span>
            </Link>
            <Link href="/how-it-works" className="sh-button sh-button-secondary">
              How does it work?
            </Link>
          </div>
          <p className="sh-small">Free · No account needed · A student project with made-up data</p>
        </div>

        <div className="sh-hero-visual">
          {photo ? (
            <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1000px) 42vw, 100vw" className="object-cover" />
          ) : (
            <div className="sh-art" aria-hidden="true">
              <div className="sh-art-window" />
              <div className="sh-art-table"><i /><i /><i /></div>
              <div className="sh-art-chair sh-art-chair-a" />
              <div className="sh-art-chair sh-art-chair-b" />
              <div className="sh-art-chair sh-art-chair-c" />
              <div className="sh-art-chair sh-art-chair-d" />
            </div>
          )}
          {rooms.length > 0 && (
            <ul className="sh-callouts" aria-label="Our rooms in numbers">
              <li className="sh-callout">
                <strong>{rooms.length}</strong> {rooms.length === 1 ? 'study room' : 'study rooms'}
              </li>
              {largest && (
                <li className="sh-callout sh-callout-sand">
                  Groups of up to <strong>{largest}</strong> students
                </li>
              )}
            </ul>
          )}
        </div>
      </section>

      {/* 2. Snelle keuze: rechtstreeks naar het filter (secundaire taak) */}
      {facilities.docs.length > 0 && (
        <section className="sh-needs" aria-labelledby="needs-title">
          <h2 id="needs-title">What do you need?</h2>
          <ul className="sh-chip-list">
            {facilities.docs.map((item) => (
              <li key={item.id}>
                <Link href={`/rooms?equipment=${item.slug}`} className="sh-chip">{item.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/rooms" className="sh-chip sh-chip-quiet">All rooms</Link>
            </li>
          </ul>
        </section>
      )}

      {/* 3. Situaties: vertrek van de vraag van de student */}
      {situations.length > 0 && (
        <section className="sh-situations" aria-labelledby="situations-title">
          <div className="sh-section-heading">
            <div>
              <p className="sh-eyebrow">What do you need a room for?</p>
              <h2 id="situations-title">Every study session needs something different.</h2>
            </div>
          </div>
          <ol>
            {situations.map((item, index) => (
              <li key={item.facility} className="sh-situation">
                <span className="sh-situation-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.question}</h3>
                <p>{item.text}</p>
                <Link href={`/rooms?equipment=${item.facility}`} className="sh-arrow-link">
                  {item.action} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 4. Het aanbod */}
      <section className="sh-section" aria-labelledby="spaces-title">
        <div className="sh-section-heading">
          <div>
            <p className="sh-eyebrow">Our study rooms</p>
            <h2 id="spaces-title">Compare and choose.</h2>
          </div>
          <Link href="/rooms" className="sh-arrow-link">
            All rooms and facilities <span aria-hidden="true">→</span>
          </Link>
        </div>
        {rooms.length ? (
          <ul className="sh-grid">
            {rooms.map((room) => (
              <li key={room.id}>
                <article className="sh-space-card">
                  <p className="sh-kicker">{room.capacity ? `Up to ${room.capacity} students` : 'Study room'}</p>
                  <h3>{room.name}</h3>
                  <p>{room.summary}</p>
                  {(room.equipment ?? []).length > 0 && (
                    <ul className="sh-tags sh-tags-static" aria-label={`Facilities in ${room.name}`}>
                      {(room.equipment ?? []).map((item) =>
                        typeof item === 'object' && item !== null ? <li key={item.id}>{item.name}</li> : null,
                      )}
                    </ul>
                  )}
                  <Link href={`/rooms/${room.slug}`} className="sh-card-link">
                    See free hours <span className="sr-only">in {room.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p>No rooms have been added yet. Please check back later.</p>
        )}
      </section>

      {/* 5. Drie stappen */}
      <section className="sh-process" aria-labelledby="process-title">
        <div>
          <p className="sh-eyebrow">How to book</p>
          <h2 id="process-title">Book an hour in three steps.</h2>
          <Link href="/how-it-works" className="sh-arrow-link">
            Everything about booking <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol>
          <li><span>01</span><div><h3>Choose a room</h3><p>Check how many people fit and which facilities it has.</p></div></li>
          <li><span>02</span><div><h3>Pick a free hour</h3><p>The room’s page shows which hours are still free.</p></div></li>
          <li><span>03</span><div><h3>Confirm</h3><p>Enter your name and email address. You immediately see a summary of your booking.</p></div></li>
        </ol>
      </section>

      {/* 6. Afsluiter */}
      <section className="sh-cta" aria-labelledby="cta-title">
        <Sparkle className="sh-deco sh-deco-b" />
        <div>
          <h2 id="cta-title">Ready to study?</h2>
          <p>
            StudyHub Ghent is a project by UGent students. You can try out a booking here, but no real room
            is reserved.
          </p>
        </div>
        <Link href="/rooms" className="sh-button sh-button-light">
          Book an hour <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  )
}
