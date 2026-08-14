const highlights = [
  { label: 'Greenhouse Drops', value: 'Fresh arrivals every week' },
  { label: 'Plant Support', value: 'Care notes with every order' },
  { label: 'Style Focus', value: 'Curated plants for cozy interiors' },
]

function AboutUs() {
  return (
    <div className="about-panel">
      <p className="hero-copy">
        Paradise Nursery helps apartment dwellers, first-time plant parents, and
        gift shoppers bring calm, breathable greenery into everyday spaces. We
        source expressive indoor plants, pair them with practical care guidance,
        and pack each order with the same attention we give our greenhouse floor.
      </p>

      <div className="about-highlights">
        {highlights.map((highlight) => (
          <div className="highlight-card" key={highlight.label}>
            <span>{highlight.label}</span>
            <strong>{highlight.value}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AboutUs