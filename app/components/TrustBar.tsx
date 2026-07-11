"use client";

// Client wordmarks — companies featured in Projects & Testimonials
const clients = [
  { name: "Finova", mark: "◆", font: "var(--alt-font),sans-serif", weight: 800, spacing: "-0.5px" },
  { name: "Healthify", mark: "✚", font: "var(--primary-font),sans-serif", weight: 600, spacing: "0" },
  { name: "Trackr", mark: "▲", font: "var(--alt-font),sans-serif", weight: 700, spacing: "0.12em" },
  { name: "NestFind", mark: "⌂", font: "Georgia, serif", weight: 400, spacing: "0" },
  { name: "Meridian", mark: "◉", font: "var(--primary-font),sans-serif", weight: 500, spacing: "0.18em" },
  { name: "Skye", mark: "✦", font: "var(--alt-font),sans-serif", weight: 800, spacing: "-0.3px" },
];

const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "9/10", label: "Clients come from referrals" },
  { value: "4.9★", label: "Average client rating" },
];

export default function TrustBar() {
  return (
    <section style={{ background: "#0d0d0d", padding: "56px 0 64px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
        <span style={{
          fontFamily: "var(--primary-font),sans-serif",
          fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.4)",
          letterSpacing: "0.15em", textTransform: "uppercase",
          display: "block", textAlign: "center", marginBottom: "34px",
        }}>
          Trusted by product teams worldwide
        </span>

        {/* Client wordmarks */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "18px 56px", marginBottom: "48px" }}>
          {clients.map(c => (
            <span
              key={c.name}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                fontFamily: c.font, fontWeight: c.weight, letterSpacing: c.spacing,
                fontSize: "19px", color: "rgba(255,255,255,0.4)",
                transition: "color 300ms ease", cursor: "default",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
            >
              <span aria-hidden style={{ fontSize: "15px" }}>{c.mark}</span>
              {c.name}
            </span>
          ))}
        </div>

        {/* Stats strip */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "40px" }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: "center", padding: "0 48px",
              borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
            }}>
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "2.2rem", fontWeight: 900, color: "#fff", display: "block", lineHeight: 1, letterSpacing: "-1px" }}>
                {s.value}
              </span>
              <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12.5px", color: "rgba(255,255,255,0.45)", marginTop: "8px", display: "block" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
