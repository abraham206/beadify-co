import "./Footer.css";

function Footer() {
  const phoneNumber = "2349153608763";

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            Beadify Co
          </a>

          <span className="footer-tagline">Beads • Culture • Elegance</span>

          <p>
            Discover beautiful bead designs inspired by cultures and traditions
            from around the world. Every bead tells a story.
          </p>

          <div className="footer-socials">
            <a
              href="https://instagram.com/yourbusiness"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>

            <a
              href="https://facebook.com/yourbusiness"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              FB
            </a>

            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              WA
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/collections">Collections</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* COLLECTIONS */}
        <div className="footer-column">
          <h3>Our Collections</h3>

          <a href="#collections">Nigerian Designs</a>
          <a href="#collections">Ghanaian Designs</a>
          <a href="#collections">Kenyan Designs</a>
          <a href="#collections">South African Designs</a>
        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <p>Have a question? We'd love to hear from you.</p>

          <a href="mailto:yourbusiness@email.com">yourbusiness@email.com</a>

          <a
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp"
          >
            Chat on WhatsApp →
          </a>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BeadAura. All rights reserved.</p>

        <p>Made with care and creativity.</p>
      </div>
    </footer>
  );
}

export default Footer;
