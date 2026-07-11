"use client";

const highlights = [
  { value: "2016", label: "Year Founded" },
  { value: "120+", label: "Projects Shipped" },
  { value: "50+", label: "Team Members" },
];

const values = [
  { icon: "◈", title: "Transparency", desc: "Weekly demos, open dashboards — you always know exactly where your project stands." },
  { icon: "◉", title: "Speed without compromise", desc: "We move fast using battle-tested processes, not shortcuts." },
  { icon: "◎", title: "Long-term thinking", desc: "We build for scale from day one — code you'll still be proud of in 5 years." },
];

export default function AboutUs() {
  return (
    <section id="about" style={{ background: "#fff", padding: "110px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

          {/* Left: text */}
          <div>
            <span style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "11px", fontWeight: 600, color: "#717580",
              letterSpacing: "0.15em", textTransform: "uppercase",
              display: "block", marginBottom: "14px",
            }}>
              About Us
            </span>

            <h2 style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "clamp(2rem,3.5vw,3.2rem)",
              fontWeight: 800, letterSpacing: "-0.5px", color: "#232323",
              lineHeight: 1.08, margin: "0 0 24px",
            }}>
              Built to build.<br />Focused on your growth.
            </h2>

            <p style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "16px", lineHeight: "30px", color: "#717580",
              margin: "0 0 18px",
            }}>
              Nxtstack Solutions is a full-service product studio founded in 2016. For nearly a decade we&apos;ve partnered with early-stage startups and Fortune 500 companies to build web apps, mobile products, and design systems that users actually love to use.
            </p>

            <p style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "16px", lineHeight: "30px", color: "#717580",
              margin: 0,
            }}>
              Our team of 50+ engineers, designers, and product strategists works as a seamless extension of yours — from first discovery call to long-term product scaling.
            </p>

            {/* Stats strip */}
            <div style={{
              display: "flex", gap: "0", marginTop: "44px",
              paddingTop: "36px", borderTop: "1px solid #e4e4e4",
            }}>
              {highlights.map((h, i) => (
                <div key={h.label} style={{
                  flex: 1, textAlign: "center",
                  borderRight: i < highlights.length - 1 ? "1px solid #e4e4e4" : "none",
                  padding: "0 24px",
                  ...(i === 0 ? { paddingLeft: 0 } : {}),
                }}>
                  <span style={{
                    fontFamily: "var(--alt-font),sans-serif",
                    fontSize: "2.4rem", fontWeight: 900, color: "#232323",
                    display: "block", lineHeight: 1, letterSpacing: "-1px",
                  }}>
                    {h.value}
                  </span>
                  <span style={{
                    fontFamily: "var(--primary-font),sans-serif",
                    fontSize: "12px", color: "#717580", marginTop: "6px", display: "block",
                  }}>
                    {h.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <div style={{ position: "relative" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
              alt="Our team"
              style={{ width: "100%", height: "520px", objectFit: "cover", borderRadius: "20px", display: "block" }}
            />
            {/* Floating award badge */}
            <div style={{
              position: "absolute", bottom: "24px", left: "24px",
              background: "rgba(13,13,13,0.88)", backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "14px", padding: "14px 20px",
            }}>
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1rem", fontWeight: 800, color: "#fff", display: "block", lineHeight: 1.2 }}>
                Award Winning
              </span>
              <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.5)", display: "block", marginTop: "2px" }}>
                8 years in the industry
              </span>
            </div>
            {/* Floating clients badge */}
            <div style={{
              position: "absolute", top: "24px", right: "24px",
              background: "rgba(255,255,255,0.95)", backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              borderRadius: "14px", padding: "12px 18px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
            }}>
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1.1rem", fontWeight: 900, color: "#232323", display: "block", lineHeight: 1.2, letterSpacing: "-0.5px" }}>
                95+ Clients
              </span>
              <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", color: "#717580", display: "block", marginTop: "2px" }}>
                worldwide
              </span>
            </div>
          </div>
        </div>

        {/* Values strip */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px",
          marginTop: "80px", paddingTop: "64px", borderTop: "1px solid #e4e4e4",
        }}>
          {values.map(v => (
            <div key={v.title} style={{
              background: "#f7f7f5", borderRadius: "16px", padding: "28px",
              transition: "all 400ms cubic-bezier(0.37,0,0.63,1)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "#232323"; (e.currentTarget as HTMLDivElement).querySelectorAll('span,p').forEach((el) => { (el as HTMLElement).style.color = el.tagName === 'SPAN' ? '#fff' : 'rgba(255,255,255,0.6)'; }); }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "#f7f7f5"; (e.currentTarget as HTMLDivElement).querySelectorAll('span,p').forEach((el) => { (el as HTMLElement).style.color = el.tagName === 'SPAN' ? '#232323' : '#717580'; }); }}
            >
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1.5rem", color: "#232323", display: "block", marginBottom: "12px", transition: "color 400ms cubic-bezier(0.37,0,0.63,1)" }}>
                {v.icon}
              </span>
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1.05rem", fontWeight: 800, color: "#232323", display: "block", marginBottom: "8px", transition: "color 400ms cubic-bezier(0.37,0,0.63,1)" }}>
                {v.title}
              </span>
              <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", lineHeight: "22px", color: "#717580", margin: 0, transition: "color 400ms cubic-bezier(0.37,0,0.63,1)" }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
