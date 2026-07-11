"use client";

type Cat = "frontend" | "backend" | "mobile" | "cloud" | "data" | "design";

const catIcons: Record<Cat, React.ReactNode> = {
  frontend: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  ),
  backend: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  mobile: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18.5h2" />
    </svg>
  ),
  cloud: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17.5 19a4.5 4.5 0 0 0 .42-8.98 6 6 0 0 0-11.7 1.62A3.5 3.5 0 0 0 6.5 19h11Z" />
    </svg>
  ),
  data: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  ),
  design: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m12 19 7-7 3 3-7 7-3-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5ZM2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" />
    </svg>
  ),
};

const row1: { name: string; cat: Cat }[] = [
  { name: "React", cat: "frontend" }, { name: "Next.js", cat: "frontend" }, { name: "Vue.js", cat: "frontend" },
  { name: "TypeScript", cat: "frontend" }, { name: "Tailwind CSS", cat: "frontend" }, { name: "Framer Motion", cat: "frontend" },
  { name: "Storybook", cat: "design" }, { name: "Figma", cat: "design" },
];
const row2: { name: string; cat: Cat }[] = [
  { name: "Node.js", cat: "backend" }, { name: "Python", cat: "backend" }, { name: "Go", cat: "backend" },
  { name: "GraphQL", cat: "backend" }, { name: "REST APIs", cat: "backend" }, { name: "WebSockets", cat: "backend" },
  { name: "AWS", cat: "cloud" }, { name: "Google Cloud", cat: "cloud" }, { name: "Docker", cat: "cloud" }, { name: "Kubernetes", cat: "cloud" },
];
const row3: { name: string; cat: Cat }[] = [
  { name: "React Native", cat: "mobile" }, { name: "Flutter", cat: "mobile" }, { name: "Swift", cat: "mobile" },
  { name: "Kotlin", cat: "mobile" }, { name: "Expo", cat: "mobile" }, { name: "PostgreSQL", cat: "data" },
  { name: "MongoDB", cat: "data" }, { name: "Redis", cat: "data" }, { name: "Supabase", cat: "data" },
  { name: "Terraform", cat: "cloud" }, { name: "CI/CD", cat: "cloud" },
];

function Chip({ name, cat }: { name: string; cat: Cat }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "10px", flexShrink: 0,
      background: "#fff", border: "1px solid #ececea", borderRadius: "12px",
      padding: "14px 22px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
      fontFamily: "var(--primary-font),sans-serif", fontSize: "15px", fontWeight: 500, color: "#232323",
      whiteSpace: "nowrap",
    }}>
      <span style={{ color: "#717580", display: "inline-flex" }}>{catIcons[cat]}</span>
      {name}
    </span>
  );
}

function MarqueeRow({ items, duration, reverse, style }: { items: { name: string; cat: Cat }[]; duration: number; reverse?: boolean; style?: React.CSSProperties }) {
  return (
    <div style={{ overflow: "hidden", ...style }}>
      <div
        className="tech-track"
        style={{
          display: "flex", gap: "14px", width: "max-content",
          animation: `tech-marquee ${duration}s linear infinite ${reverse ? "reverse" : "normal"}`,
        }}
      >
        {[...items, ...items].map((t, i) => <Chip key={`${t.name}-${i}`} name={t.name} cat={t.cat} />)}
      </div>
    </div>
  );
}

export default function Technologies() {
  return (
    <section id="technologies" style={{ background: "#f5f5f3", padding: "110px 0 90px", overflow: "hidden" }}>
      <style>{`
        @keyframes tech-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .tech-marquee-zone:hover .tech-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .tech-track { animation: none !important; } }
      `}</style>

      {/* Header — big stat left, heading right */}
      <div className="mx-auto px-6" style={{ maxWidth: "1200px", marginBottom: "72px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", alignItems: "center" }}>

          {/* Left: 30+ with painted badge + handwritten note */}
          <div style={{ position: "relative", textAlign: "center", padding: "24px 0 12px" }}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <span style={{
                fontFamily: "var(--alt-font),sans-serif", fontWeight: 800,
                fontSize: "clamp(7rem, 12vw, 11rem)", lineHeight: 0.9,
                letterSpacing: "-6px", color: "#232323",
              }}>
                30+
              </span>

              {/* Red paint-swatch badge */}
              <span style={{ position: "absolute", top: "-30px", right: "-58px", width: "158px", transform: "rotate(6deg)" }} aria-hidden>
                <svg viewBox="0 0 180 92" style={{ width: "100%", display: "block" }}>
                  <path d="M14 22 C28 6 58 10 92 7 C132 4 168 12 172 28 C177 46 172 70 150 79 C118 90 58 87 26 80 C4 75 2 42 14 22 Z" fill="#dc3131" />
                </svg>
                <span style={{
                  position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--alt-font),sans-serif", fontSize: "13px", fontWeight: 800, lineHeight: 1.35,
                  color: "#fff", textTransform: "uppercase", letterSpacing: "0.02em",
                }}>
                  <span>Battle</span>
                  <span>Tested</span>
                </span>
              </span>
            </div>

            {/* Handwritten annotation with arrow */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: "10px", marginTop: "18px" }}>
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none" style={{ flexShrink: 0, marginTop: "-6px" }} aria-hidden>
                <path d="M28 26 C18 24 10 18 8 7" stroke="#232323" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M4.5 11 8 6.5 12.5 9.5" stroke="#232323" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <span style={{
                fontFamily: "var(--hand-font), cursive", fontSize: "21px", fontWeight: 700,
                color: "#232323", textTransform: "uppercase", letterSpacing: "0.06em",
                textAlign: "left", lineHeight: 1.25, maxWidth: "230px",
              }}>
                One team covering your entire product stack.
              </span>
            </div>
          </div>

          {/* Right: heading + copy */}
          <div>
            <span style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "11px", fontWeight: 600, color: "#717580",
              letterSpacing: "0.15em", textTransform: "uppercase",
              display: "block", marginBottom: "14px",
            }}>
              Technologies
            </span>
            <h2 style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "clamp(2.2rem,4vw,3.438rem)",
              fontWeight: 800, letterSpacing: "-1px", color: "#232323",
              lineHeight: 1.05, margin: "0 0 18px",
            }}>
              Modern stack,<br />proven results.
            </h2>
            <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", fontWeight: 600, lineHeight: "28px", color: "#232323", margin: "0 0 8px" }}>
              The right tool for every job — chosen, not defaulted.
            </p>
            <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "30px", color: "#717580", margin: 0, maxWidth: "440px" }}>
              We pick what your product actually needs — not the trendiest, not the familiar. Here&apos;s what&apos;s in our arsenal, running in production today.
            </p>
          </div>
        </div>
      </div>

      {/* Full-bleed marquee rows, bottom row fading out */}
      <div
        className="tech-marquee-zone"
        style={{
          display: "flex", flexDirection: "column", gap: "16px",
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <MarqueeRow items={row1} duration={38} />
        <MarqueeRow items={row2} duration={46} reverse />
        <MarqueeRow
          items={row3}
          duration={42}
          style={{
            opacity: 0.45,
            maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
          }}
        />
      </div>

      {/* Footnote */}
      <p style={{
        textAlign: "center", margin: "48px auto 0", padding: "0 24px",
        fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", color: "#717580",
      }}>
        Don&apos;t see your stack? We adapt. Reach out and we&apos;ll tell you how.
      </p>
    </section>
  );
}
