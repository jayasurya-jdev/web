"use client";

const stats = [
  { value: "120+", label: "Apps Shipped" },
  { value: "95+", label: "Happy Clients" },
  { value: "8yr", label: "In Business" },
  { value: "50+", label: "Team Members" },
  { value: "99%", label: "Uptime SLA" },
];

const services = [
  {
    tag: "Web Applications",
    title: "Custom Web\nDevelopment",
    desc: "From landing pages to complex SaaS platforms — we ship React and Next.js apps built to handle millions of users without breaking a sweat.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    chips: ["React & Next.js", "REST & GraphQL", "Auth & Payments", "Real-time"],
    col: "1 / 3",
    row: "1 / 2",
  },
  {
    tag: "Mobile Apps",
    title: "Mobile App\nDevelopment",
    desc: "Cross-platform iOS & Android apps built with React Native — native feel, one codebase, shipped fast.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    chips: ["iOS & Android", "Offline-first", "Push Notifications", "App Store"],
    col: "3 / 4",
    row: "1 / 3",
  },
  {
    tag: "Design Systems",
    title: "UI/UX Design\nExcellence",
    desc: "Research-backed interfaces and production-ready design systems — every pixel purposeful, every interaction tested before it ships.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80",
    chips: ["Figma Systems", "User Testing", "Brand Identity", "Accessible UI"],
    col: "1 / 3",
    row: "2 / 3",
  },
];

function ServiceCard({ s }: { s: typeof services[0] }) {
  return (
    <div
      style={{
        gridColumn: s.col,
        gridRow: s.row,
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 400ms cubic-bezier(0.37,0,0.63,1), box-shadow 400ms cubic-bezier(0.37,0,0.63,1)",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1.012)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 28px 64px rgba(0,0,0,0.22)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={s.img}
        alt={s.title}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.72) 100%)" }} />

      {/* Content */}
      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "26px 28px" }}>
        {/* Top row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "10px",
            fontWeight: 700,
            color: "rgba(255,255,255,0.9)",
            background: "rgba(255,255,255,0.14)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            padding: "5px 13px",
            borderRadius: "9999px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            border: "1px solid rgba(255,255,255,0.22)",
          }}>
            {s.tag}
          </span>

          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "rgba(255,255,255,0.14)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.22)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 11L11 2M11 2H5M11 2v6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Bottom */}
        <div>
          {/* Feature chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "16px" }}>
            {s.chips.map(c => (
              <span key={c} style={{
                fontFamily: "var(--primary-font),sans-serif",
                fontSize: "10px",
                fontWeight: 600,
                color: "rgba(255,255,255,0.75)",
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                padding: "4px 11px",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.16)",
                letterSpacing: "0.04em",
              }}>{c}</span>
            ))}
          </div>

          {/* Title */}
          <h3 style={{
            fontFamily: "var(--alt-font),sans-serif",
            fontSize: "clamp(1.3rem,2.2vw,1.85rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.1,
            letterSpacing: "-0.5px",
            margin: "0 0 9px",
            whiteSpace: "pre-line",
          }}>
            {s.title}
          </h3>

          {/* Desc */}
          <p style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "13.5px",
            lineHeight: "22px",
            color: "rgba(255,255,255,0.6)",
            margin: 0,
            maxWidth: "480px",
          }}>
            {s.desc}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <>
      {/* ── Big number + text ── */}
      <section className="bg-white" style={{ padding: "110px 0 80px" }}>
        <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-20">
            <div className="flex-shrink-0 text-center md:text-left">
              <div className="flex items-start gap-2 justify-center md:justify-start">
                <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(5rem,12vw,10rem)", fontWeight: 900, color: "#232323", lineHeight: 1, letterSpacing: "-4px" }}>
                  120+
                </span>
                <div className="flex flex-col items-start pt-2">
                  <span style={{ fontSize: "1.6rem" }}>🚀</span>
                  <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#fbbf24", letterSpacing: "0.02em" }}>LIVE!</span>
                </div>
              </div>
              <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", fontWeight: 700, color: "#232323", letterSpacing: "0.12em", textTransform: "uppercase", fontStyle: "italic", marginTop: "4px", lineHeight: "18px", maxWidth: "280px" }}>
                Products shipped, loved,<br />and actively scaling.
              </p>
            </div>

            <div className="flex-1">
              <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", fontWeight: 600, color: "#717580", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "14px" }}>
                Our Expertise
              </span>
              <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(1.8rem,3vw,3.438rem)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.5px", color: "#232323", marginBottom: "20px" }}>
                The go-to team for<br />digital products.
              </h2>
              <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "30px", color: "#717580", maxWidth: "440px", margin: 0 }}>
                Over <strong style={{ color: "#232323" }}>120 shipped products</strong> that are live, loved, and actively scaling. We bring the right tech, the right process, and the right people to every build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service cards bento ── */}
      <section style={{ background: "#f5f5f3", padding: "0 0 80px" }}>
        <div className="mx-auto px-6" style={{ maxWidth: "1200px", paddingTop: "0" }}>
          {/* Badge + heading */}
          <div style={{ paddingTop: "72px", paddingBottom: "44px", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "18px" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-xs font-bold uppercase" style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", letterSpacing: "0.1em" }}>
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l1.5 4.5H14l-3.75 2.75 1.5 4.5L8 10l-3.75 2.75 1.5-4.5L2 5.5h4.5L8 1z"/></svg>
                Award Winning Development Agency
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3.5vw,3.438rem)", lineHeight: 1.1, fontWeight: 800, letterSpacing: "-0.5px", color: "#232323", margin: 0 }}>
              Built for performance,<br />designed for people.
            </h2>
          </div>

          {/* Bento grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "340px 280px", gap: "14px" }}>
            {services.map(s => <ServiceCard key={s.tag} s={s} />)}
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section style={{ background: "#0d0d0d", padding: "64px 0" }}>
        <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                  padding: "0 20px",
                }}
              >
                <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3vw,3rem)", fontWeight: 900, color: "#ffffff", lineHeight: 1, letterSpacing: "-1px" }}>
                  {s.value}
                </span>
                <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: "10px" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
