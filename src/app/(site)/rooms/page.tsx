import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Study rooms',
  description: 'Compare study rooms by their facilities and capacity.',
}
type Props = { searchParams?: Promise<{ equipment?: string | string[] }> }

export default async function RoomsPage({ searchParams }: Props = {}) {
  const params = await searchParams
  const requested = params?.equipment
  const payload = await getPayload({ config })
  const choices = (await payload.find({ collection: 'equipment', sort: 'name', depth: 0, limit: 100, joins: false })).docs
  const selected = typeof requested === 'string' ? choices.find((item) => item.slug === requested) : undefined
  const unknown = Array.isArray(requested) || (Boolean(requested) && !selected)
  const rooms = (await payload.find({
    collection: 'clinics',
    where: selected ? { equipment: { in: [selected.id] } } : {},
    sort: 'capacity', depth: 1, limit: 100, joins: false,
  })).docs

  return (
    <div className="sh-list-page">
      <header className="sh-page-intro">
        <p className="sh-eyebrow">Find your study spot</p>
        <h1>Study rooms</h1>
        <p className="sh-lead">Find a place for yourself or your group. Each room’s page shows its free hours.</p>
      </header>
      <form method="get" action="/rooms" className="sh-filter" aria-label="Filter study rooms">
        <div className="sh-filter-field">
          <label htmlFor="equipment">Which facility do you need?</label>
          <select id="equipment" name="equipment" defaultValue={selected?.slug ?? ''}>
            <option value="">All facilities</option>
            {choices.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
          </select>
        </div>
        <button type="submit" className="sh-button">Show rooms</button>
        {selected && <Link href="/rooms">Clear filter</Link>}
      </form>
      {unknown && <p className="sh-inline-note">That facility does not exist or is no longer available, so you see all rooms.</p>}
      <p className="sh-results" role="status">{rooms.length} {rooms.length === 1 ? 'room' : 'rooms'}{selected ? ` with ${selected.name.toLowerCase()}` : ''}</p>
      {rooms.length === 0 ? (
        <section className="sh-empty" aria-labelledby="empty-title">
          <h2 id="empty-title">{selected ? 'No matching room found' : 'There are no rooms yet'}</h2>
          <p>{selected ? 'Try another facility or see all rooms.' : 'Please check back later.'}</p>
          {selected && <Link href="/rooms" className="sh-button">See all rooms</Link>}
        </section>
      ) : (
        <ul className="sh-grid">
          {rooms.map((room) => (
            <li key={room.id}>
              <article className="sh-space-card">
                <p className="sh-kicker">{room.capacity ? `Up to ${room.capacity} students` : 'Capacity not specified'}</p>
                <h2>{room.name}</h2>
                <p>{room.summary}</p>
                <ul className="sh-tags" aria-label={`Facilities in ${room.name}`}>
                  {(room.equipment ?? []).map((item) => typeof item === 'object' && item !== null ? (
                    <li key={item.id}><Link href={`/equipment/${item.slug}`}>{item.name}</Link></li>
                  ) : null)}
                </ul>
                <Link href={`/rooms/${room.slug}`} className="sh-button sh-card-link">See free hours <span className="sr-only">for {room.name}</span><span aria-hidden="true">→</span></Link>
              </article>
            </li>
          ))}
        </ul>
      )}
      <p className="sh-small">A matching room is not automatically free at the time you want. Open the room’s page to see which hours are available.</p>
    </div>
  )
}
