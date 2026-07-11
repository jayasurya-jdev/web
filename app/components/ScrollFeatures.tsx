"use client";
import { useEffect, useRef, useState } from "react";

/* ── Icons ───────────────────────────────────── */
const IconGrid = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="1" y="1" width="8" height="8" rx="2" stroke="#232323" strokeWidth="1.5"/><rect x="11" y="1" width="8" height="8" rx="2" stroke="#232323" strokeWidth="1.5"/><rect x="1" y="11" width="8" height="8" rx="2" stroke="#232323" strokeWidth="1.5"/><rect x="11" y="11" width="8" height="8" rx="2" stroke="#232323" strokeWidth="1.5"/></svg>);
const IconCols = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="1" y="2" width="5" height="16" rx="2" stroke="#232323" strokeWidth="1.5"/><rect x="8" y="2" width="4" height="16" rx="2" stroke="#232323" strokeWidth="1.5"/><rect x="14" y="2" width="5" height="16" rx="2" stroke="#232323" strokeWidth="1.5"/></svg>);
const IconHover = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="1" y="5" width="18" height="12" rx="3" stroke="#232323" strokeWidth="1.5"/><circle cx="10" cy="11" r="3" stroke="#232323" strokeWidth="1.5"/><path d="M7 5V3M13 5V3" stroke="#232323" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const IconPage = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="1" width="12" height="16" rx="2" stroke="#232323" strokeWidth="1.5"/><path d="M6 5h8M6 8.5h8M6 12h5" stroke="#232323" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const IconLayers = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 1L19 6l-9 4.5L1 6l9-5z" stroke="#232323" strokeWidth="1.5" strokeLinejoin="round"/><path d="M1 11l9 4.5L19 11" stroke="#232323" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 15l9 4.5L19 15" stroke="#232323" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconDoc = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="1" width="13" height="17" rx="2" stroke="#232323" strokeWidth="1.5"/><path d="M5 5h8M5 8.5h8M5 12h5" stroke="#232323" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const IconCart = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M1 1h3l2 9h10l2-6H6" stroke="#232323" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="8" cy="17" r="1.5" stroke="#232323" strokeWidth="1.5"/><circle cx="15" cy="17" r="1.5" stroke="#232323" strokeWidth="1.5"/></svg>);
const IconFilter = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5h14M6 10h8M9 15h2" stroke="#232323" strokeWidth="1.5" strokeLinecap="round"/></svg>);

/* ── Feature 2×2 grid ────────────────────────── */
function FeatureGrid({ items }: { items: { icon: React.ReactNode; label: string; sub: string }[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
      {items.map((f) => (
        <div key={f.label} style={{ display: "flex", alignItems: "flex-start", gap: "12px", background: "#fff", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 12px rgba(0,0,0,0.055)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ width: 38, height: 38, borderRadius: "10px", background: "#f4f4f4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{f.icon}</div>
          <div>
            <div style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "13px", fontWeight: 700, color: "#232323", lineHeight: 1.3 }}>{f.label}</div>
            <div style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", color: "#717580", marginTop: "2px" }}>{f.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── CTA button ──────────────────────────────── */
function DarkBtn({ label }: { label: string }) {
  return (
    <button
      style={{ padding: "14px 30px", background: "#232323", color: "#fff", fontFamily: "var(--primary-font),sans-serif", fontSize: "15px", fontWeight: 600, borderRadius: "9999px", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px", transition: "all 400ms cubic-bezier(0.37,0,0.63,1)" }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#2946f3"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#232323"; }}
    >
      {label}
      <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
  );
}

/* ── Eyebrow pill ────────────────────────────── */
function Pill({ label, bg, border }: { label: string; bg: string; border: string }) {
  return (
    <span style={{ display: "inline-block", fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", fontWeight: 700, color: "#717580", letterSpacing: "0.18em", textTransform: "uppercase", background: bg, border: `1px solid ${border}`, borderRadius: "9999px", padding: "5px 14px", marginBottom: "20px" }}>
      {label}
    </span>
  );
}

/* ── Three panels ────────────────────────────── */

// Panel 1 — Web Applications (image: 1.jpg) — image LEFT, text RIGHT
function Panel1() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#f0f0f8 0%,#f8f6ff 45%,#eef2ff 100%)", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px", width: "100%", display: "flex", alignItems: "center", gap: "56px" }}>
        {/* Image */}
        <div style={{ flex: "0 0 52%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/1.jpg" alt="Web application showcase" style={{ width: "100%", maxHeight: "520px", objectFit: "contain", display: "block" }}/>
        </div>
        {/* Text */}
        <div style={{ flex: 1 }}>
          <Pill label="Web Applications" bg="#f0f4ff" border="#c7d2fe"/>
          <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3vw,3.2rem)", fontWeight: 900, letterSpacing: "-1px", color: "#232323", lineHeight: 1.06, margin: "0 0 12px" }}>Full-stack web<br/>applications.</h2>
          <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "28px", color: "#717580", margin: "0 0 30px", maxWidth: "360px" }}>
            From <strong style={{ color: "#232323" }}>MVPs to enterprise platforms</strong> — we ship React and Next.js apps that handle millions of users without breaking a sweat.
          </p>
          <FeatureGrid items={[
            { icon: <IconGrid/>, label: "React & Next.js", sub: "Modern stack" },
            { icon: <IconCols/>, label: "REST & GraphQL APIs", sub: "Flexible integrations" },
            { icon: <IconHover/>, label: "Auth & payments", sub: "Stripe, OAuth, JWT" },
            { icon: <IconPage/>, label: "Real-time features", sub: "WebSockets & SSE" },
          ]}/>
          <div style={{ marginTop: "28px" }}><DarkBtn label="Explore web work"/></div>
        </div>
      </div>
    </div>
  );
}

// Panel 2 — Mobile Apps (image: 2.jpg) — text LEFT, image RIGHT
function Panel2() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#fdf0f8 0%,#fdf4fb 38%,#f5f0ff 100%)", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px", width: "100%", display: "flex", alignItems: "center", gap: "56px" }}>
        {/* Text */}
        <div style={{ flex: 1 }}>
          <Pill label="Mobile Development" bg="#fdf2f8" border="#fbcfe8"/>
          <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3vw,3.2rem)", fontWeight: 900, letterSpacing: "-1px", color: "#232323", lineHeight: 1.06, margin: "0 0 12px" }}>Mobile apps<br/>users love.</h2>
          <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "28px", color: "#717580", margin: "0 0 30px", maxWidth: "360px" }}>
            <strong style={{ color: "#232323" }}>Cross-platform iOS & Android</strong> apps built with React Native — native feel, one codebase, shipped faster than you'd expect.
          </p>
          <FeatureGrid items={[
            { icon: <IconLayers/>, label: "iOS & Android", sub: "React Native" },
            { icon: <IconCols/>, label: "Offline-first sync", sub: "Works anywhere" },
            { icon: <IconHover/>, label: "Push notifications", sub: "FCM & APNs" },
            { icon: <IconDoc/>, label: "App Store ready", sub: "End-to-end submission" },
          ]}/>
          <div style={{ marginTop: "28px" }}><DarkBtn label="See mobile projects"/></div>
        </div>
        {/* Image */}
        <div style={{ flex: "0 0 52%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2.jpg" alt="Mobile app development" style={{ width: "100%", maxHeight: "520px", objectFit: "contain", display: "block" }}/>
        </div>
      </div>
    </div>
  );
}

// Panel 3 — Design Systems (image: 3.jpg) — image LEFT, text RIGHT
function Panel3() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#f0f6ff 0%,#f8fbff 42%,#fef4f0 100%)", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px", width: "100%", display: "flex", alignItems: "center", gap: "56px" }}>
        {/* Image */}
        <div style={{ flex: "0 0 52%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/3.jpg" alt="Design systems" style={{ width: "100%", maxHeight: "520px", objectFit: "contain", display: "block" }}/>
        </div>
        {/* Text */}
        <div style={{ flex: 1 }}>
          <Pill label="Design & Systems" bg="#fff7ed" border="#fed7aa"/>
          <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3vw,3.2rem)", fontWeight: 900, letterSpacing: "-1px", color: "#232323", lineHeight: 1.06, margin: "0 0 12px" }}>Design that<br/>converts.</h2>
          <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "28px", color: "#717580", margin: "0 0 30px", maxWidth: "360px" }}>
            <strong style={{ color: "#232323" }}>Research-backed interfaces</strong> and production-ready design systems — every pixel purposeful, every interaction tested before it ships.
          </p>
          <FeatureGrid items={[
            { icon: <IconCart/>, label: "Figma design systems", sub: "Token-based components" },
            { icon: <IconFilter/>, label: "Prototype & testing", sub: "Validated with users" },
            { icon: <IconGrid/>, label: "Brand identity", sub: "Strategy to assets" },
            { icon: <IconPage/>, label: "Accessible UI", sub: "WCAG 2.1 compliant" },
          ]}/>
          <div style={{ marginTop: "28px" }}><DarkBtn label="View design work"/></div>
        </div>
      </div>
    </div>
  );
}

/* ── Main ────────────────────────────────────── */
// Transition zones: [start, end] progress for each vertical slide.
// Zone 1 starts almost immediately — any lead-in reads as "I scrolled and
// nothing happened". Only a tiny hold separates and ends the transitions.
const SLIDES = [
  [0.02, 0.48], // panel 1 → 2
  [0.52, 0.98], // panel 2 → 3
];

export default function ScrollFeatures() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      if (!outerRef.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      const totalH = outerRef.current.offsetHeight - window.innerHeight;
      if (totalH <= 0) { targetRef.current = 1; return; }
      const scrolled = Math.max(0, -rect.top);
      targetRef.current = Math.min(1, scrolled / totalH);
    };
    // Inertia: each frame the displayed progress glides a fraction of the way
    // toward the scroll target, so the curtain moves smoothly instead of
    // jumping with every wheel tick.
    let raf = 0;
    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.0004) {
        currentRef.current += reduceMotion ? diff : diff * 0.075;
        setProgress(currentRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    measure();
    currentRef.current = targetRef.current;
    setProgress(targetRef.current);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Slide-in progress: 0 = below viewport, 1 = fully in place
  const rawSlide1 = Math.max(0, Math.min(1, (progress - SLIDES[0][0]) / (SLIDES[0][1] - SLIDES[0][0])));
  const rawSlide2 = Math.max(0, Math.min(1, (progress - SLIDES[1][0]) / (SLIDES[1][1] - SLIDES[1][0])));

  // Ease-in-out: gentle start, gentle landing — no sudden jumps at either end
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const slide1 = easeInOut(rawSlide1);
  const slide2 = easeInOut(rawSlide2);

  // Curtain reveal: all panels sit stacked in the same place. The active
  // panel's height shrinks from the bottom (clip), uncovering the next panel
  // already in position beneath it. Scroll-driven, so it reverses naturally.
  const panel1Clip = `inset(0 0 ${(slide1 * 100).toFixed(2)}% 0)`;
  const panel2Clip = `inset(0 0 ${(slide2 * 100).toFixed(2)}% 0)`;

  // Active dot
  const activeIndex = progress < (SLIDES[0][0] + SLIDES[0][1]) / 2 ? 0
    : progress < (SLIDES[1][0] + SLIDES[1][1]) / 2 ? 1 : 2;

  return (
    <div ref={outerRef} style={{ height: "220vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

        {/* Panel 3 — bottom of the stack, revealed last */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Panel3/>
        </div>

        {/* Panel 2 — shrinks from the bottom to reveal panel 3 */}
        <div style={{ position: "absolute", inset: 0, zIndex: 2, clipPath: panel2Clip, willChange: "clip-path" }}>
          <Panel2/>
        </div>

        {/* Panel 1 — on top, shrinks from the bottom to reveal panel 2 */}
        <div style={{ position: "absolute", inset: 0, zIndex: 3, clipPath: panel1Clip, willChange: "clip-path" }}>
          <Panel1/>
        </div>

        {/* Progress dots */}
        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px", alignItems: "center", zIndex: 20 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: activeIndex === i ? 28 : 8, height: 8, borderRadius: 9999, background: activeIndex === i ? "#232323" : "#d1d5db", transition: "all 400ms cubic-bezier(0.37,0,0.63,1)" }}/>
          ))}
        </div>
      </div>
    </div>
  );
}
