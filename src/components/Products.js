import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Product.css";
import napkin from "../assests/napkin.png";
import shredder from "../assests/plastic.avif";
import incinerator from "../assests/incinerator.jpg";
import vending from "../assests/vending.jpg";
import aglo from "../assests/bottle.jpg";
import baler from "../assests/hydraulic.jpg";

/* ─── useInView ─── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ─── Single Product Card ─── */
function ProductCard({ item, index, onDetails, onEnquire }) {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`pr-card${inView ? " pr-in" : ""}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="pr-card-img">
        <img src={item.img} alt={item.title} />
        <div className="pr-card-overlay" />
        {/* index badge */}
        <span className="pr-card-num">{String(index + 1).padStart(2, "0")}</span>
        {/* hover CTA on image */}
        <div className={`pr-card-img-cta${hovered ? " pr-visible" : ""}`}>
          <button onClick={onEnquire}>Enquire Now</button>
        </div>
      </div>

      {/* Body */}
      <div className="pr-card-body">
        <h3 className="pr-card-title">{item.title}</h3>
        <p className="pr-card-desc">{item.desc}</p>
        <div className="pr-card-tags">
          {item.tags.map((t, i) => (
            <span key={i} className="pr-tag">{t}</span>
          ))}
        </div>
        <div className="pr-card-footer">
          <button className="pr-btn-details" onClick={onDetails}>
            View Details →
          </button>
          <button className="pr-btn-enquire" onClick={onEnquire}>
            Enquire
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main ─── */
export default function Products() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [cremRef, cremInView] = useInView(0.1);
  const [trustRef, trustInView] = useInView(0.2);
  const products = [
    {
      id: "napkin-destroyer",
      img: napkin,
      title: "Napkin Destroyer",
      category: "Hygiene",
      tags: ["Hygienic", "Eco-Safe", "Institutional"],
      desc: "Patented hygienic disposal for sanitary napkins — ideal for schools, offices, hospitals and public facilities. Reduces bio-hazard waste safely.",
    },
    {
      id: "incinerator",
      img: incinerator,
      title: "Eco-Friendly Incinerator",
      category: "Waste-to-Energy",
      tags: ["Zero-Fuel", "PCB Approved", "Medical Waste"],
      desc: "Patented zero-fuel incineration reducing waste mass by 80–85% and volume by 95–96%. By-product ash usable as fertiliser or lightweight bricks.",
    },
    {
      id: "vending-machine",
      img: vending,
      title: "Napkin Vending Machine",
      category: "Hygiene",
      tags: ["Automated", "24/7 Access", "Institutional"],
      desc: "Automated sanitary napkin dispensing for schools, colleges, workplaces and public restrooms. Promotes hygiene access for all.",
    },
    {
      id: "baling-machine",
      img: baler,
      title: "Hydraulic Baling Machine",
      category: "Waste Management",
      tags: ["Hydraulic", "Compact", "Pan-India"],
      desc: "Compresses recyclable materials into tight bales for efficient storage and transport — reducing handling costs and logistics footprint.",
    },
  ];

  const filters = ["All", ...new Set(products.map(p => p.category))];
  const filtered = activeFilter === "All"
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="pr-page">
      <section className="pr-hero">

{/* 🔥 Background Image Layer */}
<div className="pr-hero-bg" />

{/* Existing Effects */}
<div className="pr-hero-overlay" />
<div className="pr-hero-orb pr-orb1" />
<div className="pr-hero-orb pr-orb2" />

{/* Content */}
<div className="pr-hero-content">
  <p className="pr-eyebrow">Eco-Machinery Range</p>

  <h1 className="pr-hero-title">
    Our <em>Products</em>
  </h1>

  <p className="pr-hero-sub">
    Precision-built, government-approved eco-machinery for solid waste management,
    hygiene, and recycling — designed for institutions, industries and municipalities across India.
  </p>

  <div className="pr-hero-stats">
    {[
      { n: "6", l: "Product Lines" },
      { n: "100+", l: "Installations" },
      { n: "PCB", l: "Approved" },
      { n: "1yr", l: "Warranty" },
    ].map((s, i) => (
      <div key={i} className="pr-hero-stat">
        <span className="pr-hero-stat-n">{s.n}</span>
        <span className="pr-hero-stat-l">{s.l}</span>
      </div>
    ))}
  </div>
</div>

{/* Scroll Indicator */}
<div className="pr-hero-scroll">
  <span>Scroll</span>
  <div className="pr-hero-scroll-line" />
</div>

</section>
  

      {/* ══ CATALOG ══ */}
      <section className="pr-catalog">

        {/* Header */}
        <div className="pr-catalog-head">
          <p className="pr-eyebrow" style={{ textAlign: "center" }}>Product Catalog</p>
          <h2 className="pr-h2" style={{ textAlign: "center" }}>
            Complete Eco-Machinery <em>Range</em>
          </h2>
          <p className="pr-catalog-sub">
            All products are designed for durability, ease of use and maximum eco-efficiency.
            Suitable for schools, hospitals, institutions and government facilities.
          </p>
        </div>

        {/* Filters */}
        <div className="pr-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`pr-filter-btn${activeFilter === f ? " pr-filter-active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="pr-grid">
          {filtered.map((item, i) => (
            <ProductCard
              key={item.id}
              item={item}
              index={i}
              onDetails={() => navigate(`/products/${item.id}`)}
              onEnquire={() => navigate("/getquote")}
            />
          ))}
        </div>
      </section>

<section
  ref={cremRef}
  className={`ab-crematorium ${cremInView ? "ab-in" : ""}`}
>
  <div className="ab-story-text fade-up">

    <h2 className="ab-title">
    Presenting <span className="highlight"> State-of-the-Art Cremation Technology </span>
    </h2>

    <p className="ab-para">
      Designed and manufactured with dignity and efficiency in mind.
    </p>

    <p className="ab-para">
      Our cremators feature advanced temperature control systems, environmentally friendly emissions control, and robust construction for reliable operation.
    </p>

    <p className="ab-para">
      With customizable options and configurations, we provide a solution that meets your unique needs.
    </p>

    <p className="ab-para">
      Trust us to deliver a cremation solution that honors the deceased while minimizing environmental impact.
    </p>

    <p className="ab-para">
      Contact us to learn more about our crematoriums and how we can support your needs.
    </p>

  </div>
</section>






      {/* ══ TRUST STRIP ══ */}
      <section ref={trustRef} className={`pr-trust ${trustInView ? "ab-in" : ""}`}>
  {[
    { icon: "🏛️", title: "Govt. Empanelled", body: "Officially empanelled with & Kerala Agro Industries." },
    { icon: "♻️", title: "Eco-Certified", body: "All machinery compliant with PCB environmental norms." },
    { icon: "🔧", title: "1-Year Warranty", body: "Onsite replacement warranty on every product." },
    { icon: "🚛", title: "Pan-India Delivery", body: "Own trucks — no third-party logistics, no delays." },
  ].map((t, i) => (
    <div key={i} className="pr-trust-card">
      <span className="pr-trust-icon">{t.icon}</span>
      <div>
        <h4>{t.title}</h4>
        <p>{t.body}</p>
      </div>
    </div>
  ))}
</section>
      

      {/* ══ CTA ══ */}
      <section className="pr-cta">
        <div className="pr-cta-orb pr-cta-orb1" />
        <div className="pr-cta-orb pr-cta-orb2" />
        <div className="pr-cta-inner">
          <p className="pr-eyebrow light" style={{ textAlign: "center" }}>Ready to Order?</p>
          <h2 className="pr-h2 light" style={{ textAlign: "center" }}>
            Get a <em>Free Quote</em> Today
          </h2>
          <p className="pr-cta-sub">
            Contact us for pricing, custom specifications, government procurement,
            or installation enquiries.
          </p>
          <div className="pr-cta-btns">
            <button className="pr-btn-primary" onClick={() => navigate("/getquote")}>
              Get a Free Quote
            </button>
            <button className="pr-btn-ghost" onClick={() => navigate("/contact")}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}