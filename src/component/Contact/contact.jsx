import { useState } from "react";
import "./contact.css";

const WHATSAPP_NUMBER = "2348012345678";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Beadify!

Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
    `;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <main className="contact-page" id="contact">
      {/* PAGE HERO */}
      <section className="contact-hero">
        <span>WE'D LOVE TO HEAR FROM YOU</span>
        <h1>
          Let's Talk <span>Beads.</span>
        </h1>
        <p>
          Have a question about our collections or need help choosing a design?
          We're always happy to help.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-container">
        <div className="contact-info">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            We'd love to
            <br />
            hear from you.
          </h2>

          <p>
            Whether you're looking for a special bead design, making an enquiry
            or simply want to know more about our collections, feel free to
            reach out.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">✆</div>
            <div>
              <h3>WhatsApp</h3>
              <p>Chat with us directly</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
              >
                Send us a message →
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">✉</div>
            <div>
              <h3>Email</h3>
              <p>For general enquiries</p>
              <a href="mailto:yourbusiness@email.com">yourbusiness@email.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">◎</div>
            <div>
              <h3>Instagram</h3>
              <p>Follow our latest designs</p>
              <a
                href="https://instagram.com/yourbusiness"
                target="_blank"
                rel="noreferrer"
              >
                Visit our Instagram →
              </a>
            </div>
          </div>

          <div className="contact-note">
            <span>✦</span>
            <p>Every bead tells a story. We'd love to help you find yours.</p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">
          <h2>Send us a message</h2>
          <p className="form-intro">
            Fill in the details below and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is your enquiry about?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>→</span>
            </button>

            <small className="form-disclaimer">
              You'll be redirected to WhatsApp to send your message.
            </small>
          </form>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="contact-bottom">
        <h2>Something beautiful starts with a conversation.</h2>
        <p>
          Explore our collections and discover designs inspired by cultures
          around the world.
        </p>

        <a href="#collections">Explore Collections →</a>
      </section>
    </main>
  );
}

export default Contact;
