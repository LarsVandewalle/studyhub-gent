import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

const findFacility = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'equipment',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    joins: { rooms: { limit: 100 } },
  })
  return result.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const facility = await findFacility((await params).slug)
  return facility ? { title: facility.name, description: facility.description ?? undefined } : {}
}

export default async function EquipmentPage({ params }: Props) {
  const facility = await findFacility((await params).slug)
  if (!facility) notFound()
  const rooms = (facility.rooms?.docs ?? [])
  .filter((room) => typeof room === 'object' && room !== null)
  .sort((a, b) => (a.capacity ?? Infinity) - (b.capacity ?? Infinity))

  return (
    <div className="sh-list-page">
      <nav aria-label="Breadcrumb" className="sh-breadcrumb">
        <Link href="/rooms">Study rooms</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{facility.name}</span>
      </nav>
      <header className="sh-page-intro">
        <p className="sh-eyebrow">Facility</p>
        <h1>{facility.name}</h1>
        {facility.description && <p className="sh-lead">{facility.description}</p>}
      </header>
      <section className="sh-section" aria-labelledby="facility-rooms">
        <h2 id="facility-rooms">Rooms with {facility.name.toLowerCase()}</h2>
        {rooms.length === 0 ? (
          <div className="sh-empty">
            <p>No rooms have this facility at the moment.</p>
            <Link href="/rooms" className="sh-button">See all rooms</Link>
          </div>
        ) : (
          <ul className="sh-grid">
            {rooms.map((room) => (
              <li key={room.id}>
                <article className="sh-space-card">
                  <p className="sh-kicker">{room.capacity ? `Up to ${room.capacity} students` : 'Study room'}</p>
                  <h3>{room.name}</h3>
                  <p>{room.summary}</p>
                  <Link href={`/rooms/${room.slug}`} className="sh-card-link">
                    See free hours <span className="sr-only">in {room.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
        <p>
          <Link href={`/rooms?equipment=${facility.slug}`} className="sh-arrow-link">
            Filter all rooms by {facility.name.toLowerCase()} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </section>
    </div>
  )
}
