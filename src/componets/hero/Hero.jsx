function Hero({ title, highlight, subtitle, text }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          {title} <span>{highlight}</span> {subtitle}
        </h1>
        <p>{text}</p>

        <div className="search">
          <input placeholder="Search" />
          <input placeholder="Location" />
          <input placeholder="Pricing" />
        </div>
      </div>

      <img
        src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
        alt="property"
      />
    </section>
  );
}

export default Hero;
