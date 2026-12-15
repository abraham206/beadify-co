import { useState } from "react";
import "./product.css";
import image1 from "../../assets/image2.jfif";
import image2 from "../../assets/image3.jfif";
import image3 from "../../assets/image4.jfif";
import image4 from "../../assets/image5.jfif";
import image5 from "../../assets/image6.jfif";
import image6 from "../../assets/image7.jfif";
import image7 from "../../assets/image8.jfif";
import image8 from "../../assets/image9.jfif";
import image9 from "../../assets/image10.jfif";
import image10 from "../../assets/image11.jfif";
import image11 from "../../assets/image12.jfif";
import image12 from "../../assets/image13.jfif";
import image13 from "../../assets/image14.jfif";
import image14 from "../../assets/image15.jfif";
import image15 from "../../assets/image16.jfif";
import image16 from "../../assets/image17.jfif";
import image17 from "../../assets/image18.jfif";
import image18 from "../../assets/image19.jfif";
import image19 from "../../assets/image20.jfif";

// const WHATSAPP_NUMBER = "2349153608763";
const WHATSAPP_NUMBER = "2348120856860";

const products = [
  {
    id: 1,
    name: "Traditional African Beads",
    country: "Nigeria",
    price: "Contact for price",
    image: image1,

    description: "Beautiful traditional Nigerian-inspired bead design.",
  },
  {
    id: 2,
    name: "Kente Inspired Beads",
    country: "Ghana",

    price: "Contact for price",
    image: image2,
    description: "Colourful bead designs inspired by Ghanaian culture.",
  },
  {
    id: 3,
    name: "Maasai Inspired Beads",
    country: "UK",
    price: "Contact for price",
    image: image3,
    description: "Distinctive colourful designs inspired by Kenya.",
  },
  {
    id: 4,
    name: "Heritage Bead Collection",
    country: "South Africa",
    price: "Contact for price",
    image: image4,
    description: "Beautiful designs inspired by South African heritage.",
  },
  {
    id: 5,
    name: "Uk Bead Collection",
    country: "UK",
    price: "Contact for price",
    image: image5,
    description: "Elegant bead designs.",
  },
  {
    id: 6,
    name: "African Heritage Bracelet",
    country: "South Africa",
    price: "Contact for price",
    image: image6,
    description: "A beautiful handmade-inspired bracelet design.",
  },
  {
    id: 7,
    name: "Colourful Cultural Beads",
    country: "Ghana",
    price: "Contact for price",
    image: image7,
    description: "A vibrant design for everyday styling.",
  },
  {
    id: 8,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image8,
    description: "A colourful cultural-inspired waist bead.",
  },
  {
    id: 9,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image9,
    description: "A colourful cultural-inspired waist bead.",
  },
  {
    id: 10,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image10,
    description: "A colourful cultural-inspired beads.",
  },
  {
    id: 11,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image11,
    description: "A colourful cultural-inspired beads.",
  },
  {
    id: 12,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image12,
    description: "A colourful cultural-inspired beads.",
  },
  {
    id: 13,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image13,
    description: "A colourful cultural-inspired beads.",
  },
  {
    id: 14,
    name: "Traditional Waist Bead",
    country: "Nigeria",
    price: "Contact for price",
    image: image14,
    description: "A colourful cultural-inspired beads.",
  },
  {
    id: 15,
    name: "Traditional Maasai Bracelet",
    country: "Kenya",
    price: "Contact for price",
    image: image15,
    description: "A colourful cultural-inspired bracelet.",
  },
  {
    id: 16,
    name: "Traditional Maasai Bracelet",
    country: "Kenya",
    price: "Contact for price",
    image: image16,
    description: "A colourful cultural-inspired bracelet.",
  },
  {
    id: 17,
    name: "Traditional Maasai Bracelet",
    country: "Kenya",
    price: "Contact for price",
    image: image17,
    description: "A colourful cultural-inspired bracelet.",
  },
  {
    id: 18,
    name: "Traditional Maasai Bracelet",
    country: "Kenya",
    price: "Contact for price",
    image: image18,
    description: "A colourful cultural-inspired bracelet.",
  },

  {
    id: 20,
    name: "Traditional Maasai Bracelet",
    country: "Kenya",
    price: "Contact for price",
    image: image19,
    description: "A colourful cultural-inspired bracelet.",
  },
];

const categories = ["All Collections", "Japanese", "South Africa", "UK"];

function Collections() {
  const [activeCategory, setActiveCategory] = useState("All Collections");

  const filteredProducts =
    activeCategory === "All Collections"
      ? products
      : products.filter((product) => product.country === activeCategory);

  const orderProduct = (product) => {
    const message = `
        Hello Beadify Co!
        I'm interested in ordering this bead design.
        Country: ${product.country}
        Image: ${window.location.origin}${product.image}
        Please provide more information about availability.
            `;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <main className="collections-page" id="collections">
      <section className="collection-hero">
        <span>DISCOVER OUR DESIGNS</span>

        <h1>
          Our <span>Products</span>
        </h1>

        <p>
          Explore beautiful bead designs inspired by different countries,
          cultures and traditions.
        </p>
      </section>

      {/* CATEGORY FILTER */}
      <section className="collection-section">
        <div className="collection-heading">
          <div>
            <span className="collection-subtitle">FIND YOUR STYLE</span>

            <h2>Explore Our Beads</h2>
          </div>

          <p>Showing {filteredProducts.length} designs</p>
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-country">{product.country}</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <span className="product-price">{product.price}</span>

                  <button
                    onClick={() => orderProduct(product)}
                    aria-label={`Order ${product.name} on WhatsApp`}
                  >
                    Order →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-products">
            No bead designs available in this collection yet.
          </p>
        )}
      </section>

      {/* CALL TO ACTION */}
      <section className="collection-cta">
        <span>HAVE SOMETHING IN MIND?</span>

        <h2>Let's find the perfect beads for you.</h2>

        <p>
          Can't find the design you're looking for? Get in touch with us and
          let's help you.
        </p>

        <button
          onClick={() =>
            window.open(
              `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello Beadify Co! I would like to make an enquiry about your bead collections.",
              )}`,
              "_blank",
            )
          }
        >
          Chat With Us on WhatsApp →
        </button>
      </section>
    </main>
  );
}

export default Collections;
