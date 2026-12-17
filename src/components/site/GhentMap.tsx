export function GhentMap() {
  return (
    <section aria-labelledby="ghent-map" className="sh-map">
      <div className="sh-map-copy">
        <p className="sh-eyebrow">Ghent as a study environment</p>
        <h2 id="ghent-map">Study in the heart of Ghent</h2>
        <p>
          This map shows central Ghent. StudyHub Ghent is a fictional
          student project and does not have a physical location.
          For this reason, no location marker is displayed.
        </p>
        <p className="sh-small">
          When the map loads, OpenStreetMap receives your IP address
          and other technical connection information.
        </p>
        <p>
          <a
            href="https://www.openstreetmap.org/?locale=en#map=14/51.0543/3.7212"
            className="sh-arrow-link"
          >
            View Ghent directly on OpenStreetMap{' '}
            <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
      <figure className="sh-map-frame">
        <iframe
          title="Map of central Ghent (OpenStreetMap)"
          src="https://www.openstreetmap.org/export/embed.html?bbox=3.7050%2C51.0450%2C3.7380%2C51.0630&layer=mapnik&locale=en"
          loading="lazy"
        />
        <figcaption>
          Map data ©{' '}
          <a href="https://www.openstreetmap.org/copyright">
            OpenStreetMap contributors
          </a>
        </figcaption>
      </figure>
    </section>
  )
}