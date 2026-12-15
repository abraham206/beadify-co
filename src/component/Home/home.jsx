import "./home.css";
const phoneNumber = "2349153608763";
import image1 from "../../assets/image2.jfif";

function Home() {
  const orderOnWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I'm interested in your bead collections.",
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="website">
      <header className="navbar">
        <a href="#" className="logo">
          <span>Beadify Co</span>
          <small>Beads • Culture • Elegance</small>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#collections">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="nav-order" onClick={orderOnWhatsApp}>
          <span>◉</span> Order on WhatsApp
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-comp">
          <div className="hero-content">
            <span className="hero-tag">Handmade Beads • Global Designs</span>

            <h1>
              Celebrate Culture
              <br />
              in Every <span>Bead</span>
            </h1>

            <p>
              Discover stunning bead designs inspired by different countries and
              cultures around the world.
            </p>

            <a href="#collections" className="hero-button">
              Explore Products →
            </a>
          </div>

          <div className="hero-image">
            <img src={image1} alt="Beautiful handmade bead jewellery" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <span>◇</span>
          <h3>Premium Quality</h3>
          <p>Beautiful Beads</p>
        </div>

        <div className="feature">
          <span>◎</span>
          <h3>Worldwide</h3>
          <p>Inspired Designs</p>
        </div>

        <div className="feature">
          <span>♡</span>
          <h3>Elegance in</h3>
          <p>Every Detail</p>
        </div>

        <div className="feature-message">
          Add a touch of culture
          <br />
          to your style today!
        </div>
      </section>
    </div>
  );
}

export default Home;
