function Hero({ onShop }) {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="section-number">
          THE NEW COLLECTION
        </span>

        <h1>
          Carry
          <br />
          <em>beautifully.</em>
        </h1>

        <p>
          Discover a refined collection of
          contemporary bags designed for
          everyday luxury.
        </p>

        <button
          className="primary-button"
          onClick={onShop}
        >
          Explore Collection
          <span>→</span>
        </button>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85"
          alt="Luxury handbag"
        />

      </div>

    </section>
  );
}

export default Hero;