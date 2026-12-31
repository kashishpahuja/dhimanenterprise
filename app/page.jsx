"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Contact details
const CONTACT_EMAIL = "dhimanjahanvi2@gmail.com";
const CONTACT_PHONES = ["9814409546", "9041709546"];

// Stock placeholders: replace with your own project photos in /public
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;
const HERO = img("photo-1600607687939-ce8a6c25118c");
const GALLERY = [
  [img("photo-1600585154340-be6161a56a0c"), "Architectural interiors"],
  [img("photo-1504307651254-35680f356dfd"), "Manufacturing and execution"],
  [img("photo-1497366216548-37526070297c"), "Commercial fit-outs"],
];

const SERVICES = [
  "Architectural woodwork",
  "Customised furniture",
  "Interior fit-outs",
  "Decorative ceilings",
  "Precision CNC Routing & Machining",
  "Metal fabrication",
  "In-house Powder Coating",
  "Acrylic & Engineered Stone Fabrication",
  "Engineered stone",
];

export default function ComingSoon() {
  const root = useRef(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".intro > *", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.to(".media", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray("figure").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(20% 10% 20% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 35%",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <main ref={root}>
      <section className="hero">
        {/* Optional: put hero.mp4 in /public. The photo shows until then. */}
        <video
          className="media"
          src="/hero.mp4"
          poster={HERO}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="intro">
          <img src="/logo.png" alt="Dhiman Enterprises logo" className="logo" />
          <p className="brand">Dhiman Enterprises</p>
          <h1>Where design meets manufacturing excellence</h1>
          <p>Our new website is coming soon.</p>
        </div>
      </section>

      <section className="about">
        <h2>Design, production, finishing and execution under one roof.</h2>
        <div>
          <p>
            Dhiman Enterprises is an integrated architectural interiors and
            manufacturing company, delivering bespoke solutions that combine
            design innovation, precision engineering and exceptional
            craftsmanship.
          </p>
          <p>
            Our expertise extends across aviation, institutional, commercial,
            hospitality and residential sectors, with prestigious projects
            including Jammu International Airport.
          </p>
        </div>
      </section>

      <section className="gallery">
        {GALLERY.map(([src, alt]) => (
          <figure key={src}>
            <img src={src} alt={alt} loading="lazy" />
          </figure>
        ))}
      </section>

      <section className="services">
        <h2>What we make</h2>
        <ul>
          {SERVICES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <footer id="contact">
        <p>
          Designed with vision. Manufactured with precision. Executed with
          excellence.
        </p>

        <div className="contact-details">
          <p>
            <span>Email:</span>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>

          <p>
            <span>Phone:</span>{" "}
            {CONTACT_PHONES.map((phone, index) => (
              <span key={phone}>
                {index > 0 && " / "}
                <a href={`tel:${phone}`}>{phone}</a>
              </span>
            ))}
          </p>
        </div>

        <small>© 2026 Dhiman Enterprises. All rights reserved.</small>
      </footer>

      {/* Sticky Floating Contact Widget (Bottom Right) */}
      <div className="sticky-contact" aria-label="Quick contact">
        {contactOpen && (
          <div className="sticky-contact-card" role="dialog" aria-label="Contact details">
            <p className="sticky-contact-title">Get in Touch</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="sticky-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{CONTACT_EMAIL}</span>
            </a>
            {CONTACT_PHONES.map((phone) => (
              <a key={phone} href={`tel:${phone}`} className="sticky-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{phone}</span>
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          className="sticky-contact-btn"
          onClick={() => setContactOpen((prev) => !prev)}
          aria-expanded={contactOpen}
          aria-label={contactOpen ? "Close contact menu" : "Open contact menu"}
        >
          {contactOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          )}
          <span>Contact</span>
        </button>
      </div>
    </main>
  );
}