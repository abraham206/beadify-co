import React from "react";
import "./About.css";
import image from "../../assets/image3.jfif";

function About() {
  return (
    <main className="about-page" id="about">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-subtitle">OUR STORY</p>

          <h1>
            Every Bead Has a Story.
            <span> Every Design Has a Meaning.</span>
          </h1>

          <p>
            We create beautiful handmade bead designs inspired by the colours,
            traditions and creativity of cultures around the world.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-story-image">
          <img src={image} alt="Handmade colourful bead jewellery" />
        </div>

        <div className="about-story-content">
          <p className="about-subtitle">WHO WE ARE</p>

          <h2>Creativity Woven Into Every Bead</h2>

          <p>
            At Beadify Co, we believe that jewellery is more than just an
            accessory. It is a way to express personality, celebrate creativity
            and tell stories.
          </p>

          <p>
            Our handmade pieces draw inspiration from different countries and
            cultures, bringing together beautiful colours, patterns and designs
            to create something unique.
          </p>

          <p>
            Each piece is thoughtfully made with attention to detail, allowing
            you to wear something that feels personal and special.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <p className="about-subtitle">WHAT WE BELIEVE</p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to create unique handmade bead accessories that
          celebrate creativity, individuality and cultural inspiration. We want
          every customer to find a piece that reflects their style and makes
          them feel confident.
        </p>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="about-section-heading">
          <p className="about-subtitle">THE BEADIFY CO DIFFERENCE</p>
          <h2>What Makes Us Special</h2>
        </div>

        <div className="about-values-grid">
          <div className="about-value-card">
            <span>01</span>
            <h3>Handmade With Care</h3>
            <p>Every design is created with care and attention to detail.</p>
          </div>

          <div className="about-value-card">
            <span>02</span>
            <h3>Cultural Inspiration</h3>
            <p>
              Our collections take inspiration from the colours and creativity
              of different cultures.
            </p>
          </div>

          <div className="about-value-card">
            <span>03</span>
            <h3>Unique Designs</h3>
            <p>We offer designs that help you express your personal style.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Find a Piece That Tells Your Story</h2>

        <p>
          Explore our collections and discover handmade designs created with
          creativity and care.
        </p>

        <a href="#collections" className="about-cta-button">
          Explore Collections
        </a>
      </section>
    </main>
  );
}

export default About;
