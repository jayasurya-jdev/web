"use client";

const plans = [
  {
    name: "Fixed Price",
    tag: "Best for MVPs",
    price: "From $15,000",
    period: "per project",
    desc: "A defined scope, clear deliverables, and a fixed timeline. No surprises, no scope creep.",
    features: [
      "Full discovery & scoping workshop",
      "Fixed scope & milestone payments",
      "UI/UX design included",
      "30-day post-launch support",
      "Source code ownership",
    ],
    cta: "Start a project",
    highlighted: false,
  },
  {
    name: "Dedicated Team",
    tag: "Most Popular",
    price: "From $12,000",
    period: "per month",
    desc: "A full-time embedded squad — engineers, designer, PM — that works exactly like an in-house team.",
    features: [
      "2–6 senior engineers + PM",
      "Daily standups & weekly demos",
      "Direct Slack access 9–6 your tz",
      "Scales up or down monthly",
      "Integrated into your tools",
    ],
    cta: "Build your team",
    highlighted: true,
  },
  {
    name: "Time & Material",
    tag: "Best for flex projects",
    price: "$85 – $150",
    period: "per hour",
    desc: "Pay for exactly what you use. Perfect for evolving requirements or adding expertise to your existing team.",
    features: [
      "Sprint-based delivery (2-week)",
      "Flexible scope per sprint",
      "Transparent time tracking",
      "Weekly invoicing",
      "Add or pause anytime",
    ],
    cta: "Get started",
    highlighted: false,
  },
];

export default function PricingModels() {
  return (
    <section id="pricing" style={{ background: "#fff", padding: "110px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <span style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "11px", fontWeight: 600, color: "#717580",
            letterSpacing: "0.15em", textTransform: "uppercase",
            display: "block", marginBottom: "14px",
          }}>
            Pricing / Engagement Models
          </span>
          <h2 style={{
            fontFamily: "var(--alt-font),sans-serif",
            fontSize: "clamp(2rem,3.5vw,3.2rem)",
            fontWeight: 800, letterSpacing: "-0.5px", color: "#232323",
            lineHeight: 1.08, margin: "0 auto 18px", maxWidth: "560px",
          }}>
            Flexible for every<br />stage of your journey.
          </h2>
          <p style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "16px", lineHeight: "30px", color: "#717580",
            maxWidth: "440px", margin: "0 auto",
          }}>
            Whether you&apos;re launching an MVP or scaling a product, we have a model that fits.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", alignItems: "start" }}>
          {plans.map(plan => (
            <div
              key={plan.name}
              style={{
                background: plan.highlighted ? "#0d0d0d" : "#fff",
                border: plan.highlighted ? "1.5px solid #2946f3" : "1.5px solid #e4e4e4",
                borderRadius: "20px",
                padding: "36px 32px",
                position: "relative",
                transition: "all 400ms cubic-bezier(0.37,0,0.63,1)",
                boxShadow: plan.highlighted ? "0 20px 60px rgba(41,70,243,0.18)" : "none",
              }}
              onMouseEnter={e => {
                if (!plan.highlighted) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = "0 20px 50px rgba(0,0,0,0.08)";
                  el.style.transform = "translateY(-4px)";
                  el.style.borderColor = "#c8c8c8";
                }
              }}
              onMouseLeave={e => {
                if (!plan.highlighted) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "#e4e4e4";
                }
              }}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <span style={{
                  position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)",
                  fontFamily: "var(--alt-font),sans-serif", fontSize: "11px", fontWeight: 800,
                  color: "#fff", background: "#2946f3",
                  padding: "5px 16px", borderRadius: "9999px", letterSpacing: "0.08em",
                  textTransform: "uppercase", whiteSpace: "nowrap",
                }}>
                  ★ Most Popular
                </span>
              )}

              {/* Tag */}
              <span style={{
                fontFamily: "var(--primary-font),sans-serif",
                fontSize: "11px", fontWeight: 600,
                color: plan.highlighted ? "rgba(255,255,255,0.5)" : "#717580",
                letterSpacing: "0.12em", textTransform: "uppercase",
                display: "block", marginBottom: "10px",
              }}>
                {plan.tag}
              </span>

              {/* Plan name */}
              <h3 style={{
                fontFamily: "var(--alt-font),sans-serif",
                fontSize: "1.4rem", fontWeight: 800,
                color: plan.highlighted ? "#fff" : "#232323",
                margin: "0 0 18px", letterSpacing: "-0.3px",
              }}>
                {plan.name}
              </h3>

              {/* Price */}
              <div style={{ marginBottom: "20px" }}>
                <span style={{
                  fontFamily: "var(--alt-font),sans-serif",
                  fontSize: "2.2rem", fontWeight: 900,
                  color: plan.highlighted ? "#fff" : "#232323",
                  letterSpacing: "-1px", lineHeight: 1,
                }}>
                  {plan.price}
                </span>
                <span style={{
                  fontFamily: "var(--primary-font),sans-serif",
                  fontSize: "13px",
                  color: plan.highlighted ? "rgba(255,255,255,0.4)" : "#717580",
                  marginLeft: "6px",
                }}>
                  {plan.period}
                </span>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: plan.highlighted ? "rgba(255,255,255,0.1)" : "#e4e4e4", marginBottom: "20px" }} />

              {/* Desc */}
              <p style={{
                fontFamily: "var(--primary-font),sans-serif",
                fontSize: "14px", lineHeight: "24px",
                color: plan.highlighted ? "rgba(255,255,255,0.6)" : "#717580",
                margin: "0 0 24px",
              }}>
                {plan.desc}
              </p>

              {/* Features */}
              <ul style={{ listStyle: "none", margin: "0 0 32px", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <span style={{
                      width: "18px", height: "18px", borderRadius: "50%",
                      background: plan.highlighted ? "#2946f3" : "#f5f5f3",
                      border: plan.highlighted ? "none" : "1.5px solid #e4e4e4",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, marginTop: "1px",
                      fontSize: "9px", color: plan.highlighted ? "#fff" : "#232323",
                    }}>
                      ✓
                    </span>
                    <span style={{
                      fontFamily: "var(--primary-font),sans-serif",
                      fontSize: "14px", lineHeight: "22px",
                      color: plan.highlighted ? "rgba(255,255,255,0.75)" : "#232323",
                    }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                style={{
                  width: "100%", padding: "14px",
                  background: plan.highlighted ? "#2946f3" : "#232323",
                  color: "#fff", border: "none", borderRadius: "9999px",
                  fontFamily: "var(--primary-font),sans-serif",
                  fontSize: "14px", fontWeight: 600, cursor: "pointer",
                  transition: "all 400ms cubic-bezier(0.37,0,0.63,1)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.opacity = "0.85";
                  el.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.opacity = "1";
                  el.style.transform = "translateY(0)";
                }}
              >
                {plan.cta}
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p style={{
          fontFamily: "var(--primary-font),sans-serif",
          fontSize: "13px", color: "#717580", textAlign: "center", marginTop: "36px",
        }}>
          All plans include an NDA, IP ownership transfer, and dedicated project manager. Questions?{" "}
          <a href="#contact" style={{ color: "#2946f3", fontWeight: 600, textDecoration: "none" }}>Talk to us →</a>
        </p>

      </div>
    </section>
  );
}
