 
import React, { useState, useEffect, useRef, useCallback } from "react";
import "./Gallery.css";

import install1 from "../assests/destroyer.jpg";
import install2 from "../assests/incineratorr.webp";
import product1 from "../assests/waste.jpg";
import product2 from "../assests/electric.avif";
import project1 from "../assests/hospital.jpg";
import project2 from "../assests/recycle.jpg";
import photo1 from "../assests/photo1.jpeg";
import photo2 from "../assests/photo2.jpeg";
import photo3 from "../assests/photo3.jpeg";
import photo4 from "../assests/photo4.jpeg";
import photo5 from "../assests/photo5.jpeg";
import photo6 from "../assests/photo6.jpeg";
import photo7 from "../assests/photo7.jpeg";
import photo8 from "../assests/photo8.jpeg";
import photo9 from "../assests/photo9.jpeg";
 
/* ─── useInView ─── */
function useInView(threshold = 0.1) {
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

const GALLERY_ITEMS = [
  { id: 1, category: "installations", title: "Napkin Destroyer — School Installation", location: "Kerala", image: install1 },
  { id: 2, category: "products", title: "ATM Model Incinerator", location: "Kerala", image: product1 },
  { id: 3, category: "projects", title: "Waste Management Project", location: "Karnataka", image: project1 },
  { id: 4, category: "products", title: "Electric Incinerator", location: "Kerala", image: product2 },
  { id: 5, category: "installations", title: "Hospital Incinerator Installation", location: "Kerala", image: install2 },
  { id: 6, category: "projects", title: "Eco Recycling System", location: "Hyderabad", image: project2 },
  { id: 7, category: "installations", title: "Eco Recycling System", location: "Hyderabad", image:  photo1},
  { id: 8, category: "installations", title: "Eco Recycling System", location: "Hyderabad", image: photo2  },
  { id: 9, category: "projects", title: "Eco Recycling System", location: "Hyderabad", image: photo3},
  { id: 10, category: "installations", title: "Eco Recycling System", location: "Hyderabad", image:   photo4},
  { id: 11, category: "products", title: "Eco Recycling System", location: "Hyderabad", image:  photo5},
  { id: 12, category: "projects", title: "Eco Recycling System", location: "Hyderabad", image:  photo6},
  { id: 13, category: "installations", title: "Eco Recycling System", location: "Hyderabad", image: photo7},
  { id: 14, category: "products", title: "Eco Recycling System", location: "Hyderabad", image: photo8},
  { id: 15, category: "installations", title: "Eco Recycling System", location: "Hyderabad", image: photo9},
  ];
 

 

const FILTERS = [
  { key: "all", label: "All", count: GALLERY_ITEMS.length },
  { key: "products", label: "Products", count: GALLERY_ITEMS.filter(i => i.category === "products").length },
  { key: "installations", label: "Installations", count: GALLERY_ITEMS.filter(i => i.category === "installations").length },
  { key: "projects", label: "Projects", count: GALLERY_ITEMS.filter(i => i.category === "projects").length },
  { key: "Original Products", label: "Core Creations", count:GALLERY_ITEMS.filter(i => i.category === "Original Products").length  },
];

 
function GalleryCard({ item, index, onOpen }) {
  const [ref, inView] = useInView(0.08);
  return (
    <div
      ref={ref}
      className={`gl-card${inView ? " gl-in" : ""}`}
      style={{ transitionDelay: `${(index % 3) * 0.09}s` }}
      onClick={() => onOpen(item)}
    >
      <div className="gl-card-img">
        <img src={item.image} alt={item.title} loading="lazy" />
        <div className="gl-card-img-overlay" />
      </div>
      <div className="gl-card-info">
        <span className="gl-card-cat">{item.category}</span>
        <p className="gl-card-title">{item.title}</p>
        <span className="gl-card-loc">📍 {item.location}</span>
      </div>
      <div className="gl-card-cta">
        <span>View ↗</span>
      </div>
    </div>
  );
}

 
function Lightbox({ item, items, onClose, onPrev, onNext }) {
   
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose, onNext, onPrev]);

 
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const idx = items.findIndex(i => i.id === item.id);

  return (
    <div className="gl-lightbox" onClick={onClose}>
  
      <button className="gl-lb-close" onClick={onClose} aria-label="Close">✕</button>
 
      <span className="gl-lb-counter">{idx + 1} / {items.length}</span>

     
      <button className="gl-lb-nav gl-lb-prev" onClick={e => { e.stopPropagation(); onPrev(); }} aria-label="Previous">‹</button>

   
      <div className="gl-lb-content" onClick={e => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <div className="gl-lb-caption">
          <span className="gl-lb-cat">{item.category}</span>
          <h3>{item.title}</h3>
          <span className="gl-lb-loc">📍 {item.location}</span>
        </div>
      </div>

    
      <button className="gl-lb-nav gl-lb-next" onClick={e => { e.stopPropagation(); onNext(); }} aria-label="Next">›</button>
    </div>
  );
}

 
export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null); 
  const [animating, setAnimating] = useState(false);

  const filtered = filter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === filter);
 
  const handleFilter = (key) => {
    if (key === filter) return;
    setAnimating(true);
    setTimeout(() => { setFilter(key); setAnimating(false); }, 220);
  };

 
  const openLightbox = useCallback((item) => setLightbox(item), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const navigateLightbox = useCallback((dir) => {
    if (!lightbox) return;
    const arr = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === filter);
    const idx = arr.findIndex(i => i.id === lightbox.id);
    const next = (idx + dir + arr.length) % arr.length;
    setLightbox(arr[next]);
  }, [lightbox, filter]);

  return (
    <div className="gl-page">

      {/* ══ HERO ══ */}
      <section className="gl-hero">
        <div class="gl-hero-bg">
        <div className="gl-hero-overlay" />
        <div className="gl-hero-orb gl-orb1" />
        <div className="gl-hero-orb gl-orb2" />
        <div className="gl-hero-content">
          <p className="gl-eyebrow">Photo Gallery</p>
          <h1 className="gl-hero-title">Our Work in <em>Action</em></h1>
          <p className="gl-hero-sub">
            Installation photos, product imagery and government project documentation
            from across India.
          </p>
          <div className="gl-hero-stats">
            {[
              { n: `${GALLERY_ITEMS.length}+`, l: "Photos" },
              { n: "100+", l: "Installations" },
              { n: "15+", l: "States" },
            ].map((s, i) => (
              <div key={i} className="gl-hero-stat">
                <span className="gl-hero-stat-n">{s.n}</span>
                <span className="gl-hero-stat-l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="gl-hero-scroll">
          <span>Scroll</span>
          <div className="gl-hero-scroll-line" />
        </div>
        </div>
      </section>

      {/* ══ CATALOG ══ */}
      <section className="gl-catalog">

        {/* Header */}
        <div className="gl-catalog-head">
          <p className="gl-eyebrow dark">Browse</p>
          <h2 className="gl-h2">Installation &amp; <em>Product Gallery</em></h2>
        </div>

        {/* Filter tabs */}
        <div className="gl-filters">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`gl-filter-btn${filter === f.key ? " gl-filter-active" : ""}`}
              onClick={() => handleFilter(f.key)}
            >
              {f.label}
              <span className="gl-filter-count">{f.count}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={`gl-grid${animating ? " gl-grid-out" : ""}`}>
          {filtered.map((item, i) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={i}
              onOpen={openLightbox}
            />
          ))}
        </div>

      </section>

      {/* ══ CTA ══ */}
      <section className="gl-cta">
        <div className="gl-cta-orb gl-cta-orb1" />
        <div className="gl-cta-orb gl-cta-orb2" />
        <div className="gl-cta-inner">
          <p className="gl-eyebrow" style={{ textAlign: "center" }}>Interested?</p>
          <h2 className="gl-h2 light" style={{ textAlign: "center" }}>
            Ready to install at<br /><em>your facility?</em>
          </h2>
          <p className="gl-cta-sub">
            Get a free consultation and custom quote for your institution.
          </p>
          <div className="gl-cta-btns">
            <a href="/getquote" className="gl-btn-primary">Get a Free Quote</a>
            <a href="/products" className="gl-btn-ghost">Browse Products</a>
          </div>
        </div>
      </section>

      {/* ══ LIGHTBOX ══ */}
      {lightbox && (
        <Lightbox
          item={lightbox}
          items={filtered}
          onClose={closeLightbox}
          onPrev={() => navigateLightbox(-1)}
          onNext={() => navigateLightbox(1)}
        />
      )}

    </div>
  );
}