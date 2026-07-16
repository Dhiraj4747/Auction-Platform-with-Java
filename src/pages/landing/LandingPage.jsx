import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing">

      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">Auctra</h2>

        <nav>
          <a href="/">Home</a>
          <a href="/auctions">Auctions</a>
          <a href="/login">Login</a>
          <a href="/register" className="register-btn">
            Register
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-text">
          <h1>
            Where Value Finds Its <span>True Price</span>
          </h1>

          <p>
            Bid on rare collectibles, antiques, art, electronics and more.
            Join thousands of buyers and sellers around the world.
          </p>

          <div className="buttons">
            <button className="primary-btn">Start Bidding</button>
            <button className="secondary-btn">Browse Auctions</button>
          </div>
        </div>

        <div className="auction-card">
          <h3>Featured Auction</h3>

          <p className="item-name">Vintage Typewriter</p>

          <p>Current Bid</p>

          <h2>$1,240</h2>

          <button className="primary-btn">Place Bid</button>
        </div>

      </section>

      {/* Featured Auctions */}

      <section className="featured">

        <h2>Featured Auctions</h2>

        <div className="cards">

          <div className="card">
            <h3>Omega Watch</h3>
            <p>Current Bid: $6,850</p>
          </div>

          <div className="card">
            <h3>Vintage Guitar</h3>
            <p>Current Bid: $9,400</p>
          </div>

          <div className="card">
            <h3>Oil Painting</h3>
            <p>Current Bid: $2,100</p>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer>
        <p>© 2026 Auctra. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default LandingPage;