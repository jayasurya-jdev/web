"use client";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "First call to product roadmap — we map your goals, users, and constraints before a single pixel of design begins.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
    tag: "Week 1–2",
    accent: "#2946f3",
  },
  {
    num: "02",
    title: "Design & Prototype",
    desc: "High-fidelity Figma wireframes and interactive prototypes — you approve every screen before development starts.",
    img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80",
    tag: "Week 3–4",
    accent: "#724ade",
  },
  {
    num: "03",
    title: "Build & Integrate",
    desc: "Agile sprints, daily updates, clean documented code — APIs, auth, payments, and every integration wired and load-tested.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    tag: "Week 5–12",
    accent: "#1ea3b1",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "Full QA, deployment, monitoring dashboards, and ongoing support — we stay in the picture as your user base grows.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    tag: "Week 13+",
    accent: "#2ebb79",
  },
];

/* Rotating circular text badge */
function SpinBadge() {
  return (
    <div className="hidden lg:block" style={{ position: "absolute", top: "-26px", right: "0", width: "112px", height: "112px" }} aria-hidden>
      <svg viewBox="0 0 112 112" style={{ width: "100%", height: "100%", animation: "process-spin 16s linear infinite" }}>
        <defs>
          <path id="badge-circle" d="M56,56 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
          <linearGradient id="badge-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4772E" />
            <stop offset="55%" stopColor="#EF2B62" />
            <stop offset="100%" stopColor="#724ade" />
          </linearGradient>
        </defs>
        <circle cx="56" cy="56" r="54" fill="none" stroke="url(#badge-ring)" strokeWidth="2.5" />
        <text style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.22em", fill: "#fff" }}>
          <textPath href="#badge-circle">OUR PROCESS • CALL TO LAUNCH •</textPath>
        </text>
      </svg>
      <span style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--alt-font),sans-serif", fontSize: "18px", fontWeight: 800, color: "#fff",
      }}>
        ↓
      </span>
    </div>
  );
}

export default function Process() {
  return (
    <section style={{ background: "#191c23", padding: "110px 0 90px", overflow: "hidden" }}>
      <style>{`
        @keyframes process-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { section [style*="process-spin"] { animation: none !important; } }
      `}</style>

      <div className="mx-auto px-6" style={{ maxWidth: "1200px", position: "relative" }}>

        {/* Ghost word behind the header */}
        <span aria-hidden style={{
          position: "absolute", top: "-72px", left: "50%", transform: "translateX(-50%)",
          fontFamily: "var(--alt-font),sans-serif", fontWeight: 800,
          fontSize: "clamp(7rem, 17vw, 15rem)", letterSpacing: "-8px", lineHeight: 1,
          color: "rgba(255,255,255,0.045)", whiteSpace: "nowrap",
          pointerEvents: "none", userSelect: "none",
        }}>
          process
        </span>

        <SpinBadge />

        {/* Header */}
        <div style={{ position: "relative", textAlign: "center", marginBottom: "72px", paddingTop: "34px" }}>
          <h2 style={{
            fontFamily: "var(--alt-font),sans-serif",
            fontSize: "clamp(1.9rem,3.2vw,2.8rem)",
            fontWeight: 800, letterSpacing: "-0.5px", color: "#fff",
            lineHeight: 1.15, margin: "0 auto", maxWidth: "560px",
          }}>
            How we bring your<br />idea to life.
          </h2>
        </div>

        {/* Step cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {steps.map((s) => (
            <div
              key={s.num}
              style={{
                background: "#1f232c",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "14px",
                padding: "18px 18px 26px",
                transition: "all 400ms cubic-bezier(0.37,0,0.63,1)",
                cursor: "default",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "translateY(-6px)";
                el.style.borderColor = "rgba(255,255,255,0.16)";
                el.style.boxShadow = `0 24px 60px rgba(0,0,0,0.45), 0 0 50px ${s.accent}22`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "rgba(255,255,255,0.07)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Image with accent glow */}
              <div style={{ position: "relative", width: "100%", height: "170px", borderRadius: "10px", overflow: "hidden", marginBottom: "22px", boxShadow: `0 0 44px ${s.accent}33` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,12,18,0.5) 0%, transparent 55%)" }} />
                <span style={{
                  position: "absolute", bottom: "12px", left: "12px",
                  fontFamily: "var(--alt-font),sans-serif", fontSize: "11px", fontWeight: 800,
                  color: "#fff", background: s.accent,
                  padding: "4px 11px", borderRadius: "9999px", letterSpacing: "0.06em",
                }}>
                  {s.num}
                </span>
                <span style={{
                  position: "absolute", bottom: "12px", right: "12px",
                  fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", fontWeight: 600,
                  color: "#fff", background: "rgba(15,17,24,0.75)",
                  backdropFilter: "blur(8px)", padding: "4px 10px", borderRadius: "9999px",
                }}>
                  {s.tag}
                </span>
              </div>

              {/* Text */}
              <h4 style={{
                fontFamily: "var(--alt-font),sans-serif",
                fontSize: "15px", fontWeight: 800, color: "#fd961e",
                letterSpacing: "-0.2px", margin: "0 0 8px", lineHeight: 1.3,
              }}>
                {s.title}
              </h4>
              <p style={{
                fontFamily: "var(--primary-font),sans-serif",
                fontSize: "13.5px", lineHeight: "23px", color: "rgba(255,255,255,0.48)", margin: 0,
              }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom pill strip */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginTop: "64px", flexWrap: "wrap" }}>
          <span style={{
            fontFamily: "var(--alt-font),sans-serif", fontSize: "10px", fontWeight: 800,
            color: "#10131f", background: "#2ebb79", letterSpacing: "0.08em",
            padding: "5px 14px", borderRadius: "9999px", textTransform: "uppercase",
          }}>
            Process
          </span>
          <a
            href="#contact"
            style={{
              fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", fontWeight: 600,
              color: "rgba(255,255,255,0.85)", letterSpacing: "0.12em", textTransform: "uppercase",
              textDecoration: "none", transition: "color 300ms ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
          >
            A proven 4-step process, refined over 120+ projects <span aria-hidden>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
