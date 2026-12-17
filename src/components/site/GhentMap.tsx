export function GhentMap() {
  return (
    <section aria-labelledby="ghent-map" className="sh-map">
      <div className="sh-map-copy">
        <p className="sh-eyebrow">Gent als studieomgeving</p>
        <h2 id="ghent-map">Studeren in het hart van Gent</h2>
        <p>
          Deze kaart toont de omgeving van Gent. StudyHub Gent is een fictief project en heeft geen echte
          vestiging; je ziet daarom bewust geen markering.
        </p>
        <p className="sh-small">Bij het laden van de kaart ontvangt OpenStreetMap onder meer je IP-adres.</p>
        <p>
          <a href="https://www.openstreetmap.org/#map=14/51.0543/3.7212" className="sh-arrow-link">
            Bekijk Gent rechtstreeks op OpenStreetMap <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
      <figure className="sh-map-frame">
        <iframe
          title="Kaart van het centrum van Gent (OpenStreetMap)"
          src="https://www.openstreetmap.org/export/embed.html?bbox=3.7050%2C51.0450%2C3.7380%2C51.0630&layer=mapnik"
          loading="lazy"
        />
        <figcaption>
          Kaartgegevens ©{' '}
          <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-bijdragers</a>
        </figcaption>
      </figure>
    </section>
  )
}