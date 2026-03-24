import React from "react";
import "./ProductDetail.css";
import { useParams, Link } from "react-router-dom";

import napkin from "../assests/napkin.png";
import shredder from "../assests/plastic.avif";
import incinerator from "../assests/incinerator.jpg";
import vending from "../assests/vending.jpg";
import aglo from "../assests/bottle.jpg";
import baler from "../assests/hydraulic.jpg";

function ProductDetail() {
  const { id } = useParams();

  const productData = {
    "napkin-destroyer": {
      title: "Napkin Destroyers",
      img: napkin,
      desc: "Safe & hygienic disposal of sanitary napkins",
      text: "Our Napkin Destroyers offer a safe, hygienic, and efficient method of destroying used sanitary napkins. Designed for installation in schools, offices, hospitals, and public restrooms, they help promote menstrual hygiene management in a discreet and eco-responsible way.",

      specifications: [
        "Electric incinerator technology",
        "Odour-free, smoke-free operation",
        "Compact wall-mount design",
        "Easy to maintain & clean",
        "Low power consumption",
        "Suitable for indoor installation",
      ],
      features: [
        "Complete incineration — no residual waste",
        "Hygienic touch-free operation",
        "Stainless steel interior",
        "Auto shut-off safety mechanism",
      ],
      applications: [
        "Schools & colleges",
        "Hospitals & clinics",
        "Corporate offices",
        "Public restrooms",
      ],
    },

    "plastic-shredder": {
      title: "Plastic Shredder",
      img: shredder,
      desc: "Efficient plastic waste shredding",
      text: "Our Plastic Shredders offer reliable, high-torque shredding of plastic waste — reducing volume significantly for easier disposal or recycling. Suitable for factories, recycling centres, and waste management facilities.",

      specifications: [
        "High-torque electric motor",
        "Heavy-duty steel blades",
        "Multi-material compatibility",
        "Safety lock system",
        "Low vibration design",
      ],
      features: [
        "Shreds PET, HDPE, LDPE",
        "Overload protection",
        "Easy blade replacement",
        "Reversible motor",
      ],
      applications: [
        "Recycling units",
        "Waste management centers",
        "Manufacturing plants",
      ],
    },

    incinerator: {
      title: "Eco-Friendly Incinerator",
      img: incinerator,
      desc: "High temperature waste disposal",
      text: "An Eco-Friendly Incinerator is designed for safe and hygienic disposal of sanitary and medical waste. It uses high-temperature burning technology to destroy waste efficiently while minimizing smoke and harmful emissions. Ideal for schools, hospitals, offices, and public facilities, it provides a reliable and environmentally responsible waste management solution.",

      specifications: [
        "High-temperature chamber",
        "Pollution control system",
        "Minimal ash output",
        "Digital temperature control",
      ],
      features: [
        "Two-chamber design",
        "Automatic ignition",
        "Stainless steel lining",
        "CPCB compliant",
      ],
      applications: [
        "Hospitals",
        "Clinics",
        "Laboratories",
        "Medical waste units",
      ],
    },

    "vending-machine": {
      title: "Napkin Vending Machine",
      img: vending,
      desc: "Automatic sanitary napkin dispenser",
      text: "Our Sanitary Napkin Vending Machines provide easy, private access to sanitary napkins for women and girls in schools, colleges, and public spaces. Available in coin-operated and token-operated variants.",

      specifications: [
        "Coin/token operated",
        "High storage capacity",
        "Tamper-proof body",
        "Wall-mounted/free-standing",
      ],
      features: [
        "Dispenses standard napkins",
        "Custom branding panel",
        "Lockable refill door",
        "Durable coating",
      ],
      applications: [
        "Schools & colleges",
        "Railway stations",
        "Airports",
        "Corporate offices",
      ],
    },

    agglomerator: {
      title: "Agglomerator Machine",
      img: aglo,
      desc: "Plastic recycling machine",
      text: "Our Agglo Machines convert waste plastic films, bags, and thin plastic sheets into dense, homogenous granules that are ready for re-processing. A critical piece of equipment for any plastic recycling operation.",

      specifications: [
        "Stainless steel drum",
        "Heavy-duty motor",
        "Friction heat process",
        "Compact design",
      ],
      features: [
        "Handles LDPE, PP, PS",
        "Water cooling system",
        "Continuous operation",
        "Low energy usage",
      ],
      applications: [
        "Plastic recycling plants",
        "Manufacturing units",
        "Waste centers",
      ],
    },

    "baling-machine": {
      title: "Hydraulic Baling Machine",
      img: baler,
      desc: "Compress recyclable materials",
      text: "A Hydraulic Baling Machine is used to compress recyclable waste such as plastic, paper, cardboard, and metal into compact bundles. It helps reduce storage space and makes transportation easier, making it ideal for recycling centers, industries, and waste management facilities.",

      specifications: [
        "Heavy-duty hydraulic system",
        "High compression force",
        "Easy operation",
        "Low maintenance",
      ],
      features: [
        "Efficient compaction",
        "Durable build",
        "Safe operation",
        "Energy efficient",
      ],
      applications: ["Recycling plants", "Warehouses", "Industrial units"],
    },
  };

  const product = productData[id];

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-detail-page">
      <div className="product-hero">
        <h1>{product.title}</h1>
        <p>{product.desc}</p>
      </div>

      <div className="product-detail-container">
        <div className="product-image">
          <img src={product.img} alt={product.title} />
        </div>

        <div className="product-info">
          <Link to="/products" className="back-btn">
            ← Back to Products
          </Link>

          <h2>{product.title}</h2>
          <p>{product.text}</p>

          <div className="product-buttons">
            <Link to="/getquote">
              <button className="enquiry-btn">Send Enquiry</button>
            </Link>

            <Link to="/getquote">
              <button className="contact-btn">Contact Us</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="product-extra">
        <div className="box">
          <h3>⚙️ Specifications</h3>

          {product.specifications.map((item, i) => (
            <p key={i}>✔️ {item}</p>
          ))}
        </div>

        <div className="box">
          <h3>✨ Key Features</h3>

          {product.features.map((item, i) => (
            <p key={i}>✔️ {item}</p>
          ))}
        </div>

        <div className="box">
          <h3>🏢 Applications</h3>

          {product.applications.map((item, i) => (
            <p key={i}>✔️ {item}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
