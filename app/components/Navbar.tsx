"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Work", href: "#work", id: "work" },
  { label: "About Us", href: "#about", id: "about" },
  { label: "Technologies", href: "#technologies", id: "technologies" },
  { label: "Features", href: "#features", id: "features" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
const ctaGradient = "linear-gradient(90deg, #F4772E 0%, #EF2B62 55%, #E9238E 100%)";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // scroll-spy: last section whose top has passed the header line
      let current = "home";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-nav fixed top-0 left-0 right-0 z-50" style={{ padding: scrolled ? "10px 12px" : "0", transition: `padding 500ms ${ease}` }}>
      <style>{`
        .site-nav a:focus-visible, .site-nav button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 999px; }
        @media (prefers-reduced-motion: reduce) { .site-nav, .site-nav * { transition-duration: 0.01ms !important; } }
      `}</style>

      <nav
        style={{
          position: "relative",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          maxWidth: scrolled ? 1120 : "100%",
          margin: "0 auto",
          padding: scrolled ? "8px 10px 8px 22px" : "18px 32px",
          borderRadius: scrolled ? 999 : 0,
          background: scrolled ? "rgba(19,23,38,0.72)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(160%)" : "none",
          border: `1px solid ${scrolled ? "rgba(255,255,255,0.09)" : "transparent"}`,
          boxShadow: scrolled ? "0 12px 40px rgba(0,0,0,0.4)" : "none",
          transition: `all 500ms ${ease}`,
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", flexShrink: 0 }}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-teal-400 flex items-center justify-center">
            <span className="text-white font-bold text-sm" style={{ fontFamily: "var(--alt-font),sans-serif" }}>N</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight" style={{ fontFamily: "var(--alt-font),sans-serif" }}>
            Nxtstack<span className="text-purple-400">·</span><span style={{ fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>solutions</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center" style={{ listStyle: "none", margin: 0, padding: 0, gap: 2 }}>
          {links.map(link => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  style={{
                    display: "inline-block", padding: "8px 14px", borderRadius: 999,
                    fontFamily: "var(--primary-font),sans-serif", fontSize: "13.5px", fontWeight: 500,
                    color: isActive ? "#fff" : "rgba(255,255,255,0.68)",
                    background: isActive ? "rgba(255,255,255,0.09)" : "transparent",
                    textDecoration: "none",
                    transition: `color 300ms ease, background 300ms ease`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#fff"; if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = isActive ? "#fff" : "rgba(255,255,255,0.68)"; e.currentTarget.style.background = isActive ? "rgba(255,255,255,0.09)" : "transparent"; }}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex"
          style={{
            alignItems: "center", gap: 8,
            padding: "10px 20px", borderRadius: 999,
            background: ctaGradient,
            color: "#fff", fontSize: "13.5px", fontWeight: 600,
            textDecoration: "none", flexShrink: 0,
            fontFamily: "var(--primary-font),sans-serif",
            boxShadow: "0 8px 24px rgba(238,42,104,0.32)",
            transition: `transform 300ms ${ease}, box-shadow 300ms ${ease}`,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(238,42,104,0.45)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(238,42,104,0.32)"; }}
        >
          Start a Project
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </a>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
          style={{
            width: 40, height: 40, borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.05)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5,
            cursor: "pointer", flexShrink: 0,
          }}
        >
          <span style={{ width: 16, height: 1.8, borderRadius: 2, background: "#fff", transition: `transform 300ms ${ease}`, transform: menuOpen ? "translateY(3.4px) rotate(45deg)" : "none" }} />
          <span style={{ width: 16, height: 1.8, borderRadius: 2, background: "#fff", transition: `transform 300ms ${ease}`, transform: menuOpen ? "translateY(-3.4px) rotate(-45deg)" : "none" }} />
        </button>

        {/* Mobile menu panel */}
        <div
          className="lg:hidden"
          style={{
            position: "absolute", top: "calc(100% + 10px)", left: scrolled ? 0 : 12, right: scrolled ? 0 : 12,
            borderRadius: 20,
            background: "rgba(19,23,38,0.92)",
            backdropFilter: "blur(24px) saturate(160%)",
            WebkitBackdropFilter: "blur(24px) saturate(160%)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            padding: "14px 14px 16px",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0) scale(1)" : "translateY(-8px) scale(0.98)",
            transformOrigin: "top center",
            pointerEvents: menuOpen ? "auto" : "none",
            transition: `opacity 300ms ${ease}, transform 300ms ${ease}`,
          }}
        >
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "11px 16px", borderRadius: 12,
                fontFamily: "var(--primary-font),sans-serif", fontSize: 15, fontWeight: 500,
                color: active === link.id ? "#fff" : "rgba(255,255,255,0.72)",
                background: active === link.id ? "rgba(255,255,255,0.08)" : "transparent",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              marginTop: 10, padding: "13px 20px", borderRadius: 999,
              background: ctaGradient, color: "#fff",
              fontFamily: "var(--primary-font),sans-serif", fontSize: 15, fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(238,42,104,0.32)",
            }}
          >
            Start a Project
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </nav>
    </div>
  );
}
