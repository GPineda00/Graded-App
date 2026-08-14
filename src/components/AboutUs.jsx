const highlights = [
  { label: 'Greenhouse Drops', value: 'Fresh arrivals every week' },
  { label: 'Plant Support', value: 'Care notes with every order' },
  { label: 'Style Focus', value: 'Curated plants for cozy interiors' },
]

function AboutUs() {
  return (
    <div className="about-us-container">
      <div className="about-us-copy">
        <p className="hero-copy">
          Paradise Nursery is a plant shop built for apartment dwellers,
          first-time plant parents, and gift shoppers who want welcoming indoor
          greenery without the guesswork.
        </p>
        <p className="hero-copy">
          Our mission is to make plant care feel approachable by pairing each
          order with practical guidance, thoughtful recommendations, and resilient
          varieties that fit real daily routines.
        </p>
        <p className="hero-copy">
          We offer curated houseplants, styling-friendly nursery picks, and
          ongoing support so customers can choose, care for, and enjoy healthy
          plants in every room of the home.
        </p>
      </div>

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