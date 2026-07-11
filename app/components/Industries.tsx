"use client";

const industries = [
  { icon: "◈", name: "Fintech", desc: "Payment flows, dashboards, and compliance-ready banking products." },
  { icon: "✚", name: "Healthcare", desc: "Telemedicine, patient portals, and HIPAA-conscious mobile apps." },
  { icon: "▣", name: "Logistics & Supply Chain", desc: "Fleet tracking, ops dashboards, and route optimization tools." },
  { icon: "◉", name: "E-commerce & Retail", desc: "Storefronts, checkout optimization, and inventory platforms." },
  { icon: "✦", name: "SaaS & B2B Platforms", desc: "Multi-tenant products, billing, and collaboration tools." },
  { icon: "⌂", name: "Real Estate & PropTech", desc: "Listing platforms, virtual tours, and agent-client marketplaces." },
];

export default function Industries() {
  return (
    <section style={{ background: "#fff", padding: "0 0 110px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "11px", fontWeight: 600, color: "#717580",
            letterSpacing: "0.15em", textTransform: "uppercase",
            display: "block", marginBottom: "14px",
          }}>
            Industries
          </span>
          <h2 style={{
            fontFamily: "var(--alt-font),sans-serif",
            fontSize: "clamp(1.8rem,3vw,2.6rem)",
            fontWeight: 800, letterSpacing: "-0.5px", color: "#232323",
            lineHeight: 1.1, margin: 0,
          }}>
            We speak your industry&apos;s language.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {industries.map(ind => (
            <div
              key={ind.name}
              style={{
                background: "#f7f7f5", borderRadius: "16px", padding: "26px 28px",
                border: "1px solid transparent",
                transition: "all 300ms ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e4e4e4"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#f7f7f5"; e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                <span aria-hidden style={{ fontSize: "18px", color: "#2946f3" }}>{ind.icon}</span>
                <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "17px", fontWeight: 700, color: "#232323" }}>
                  {ind.name}
                </span>
              </div>
              <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", lineHeight: "24px", color: "#717580", margin: 0 }}>
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
