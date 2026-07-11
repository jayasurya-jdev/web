"use client";

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#131726 url('/footer-img.jpg') center / cover no-repeat",
      }}
    >
      {/* center content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 860, margin: "0 auto", padding: "140px 24px 130px", textAlign: "center" }}>
        <span
          style={{ display: "inline-block", padding: "11px 26px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.02)", fontFamily: "var(--primary-font),sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "#fff" }}
        >
          120+ products shipped since 2016
        </span>

        <h2
          style={{ margin: "34px 0 0", fontFamily: "var(--alt-font),sans-serif", fontWeight: 700, fontSize: "clamp(34px, 5.2vw, 58px)", lineHeight: 1.17, letterSpacing: "-1.5px", color: "#fff" }}
        >
          Have an idea worth building?<br />Let&apos;s make it real.
        </h2>

        <p style={{ margin: "22px 0 0", fontFamily: "var(--primary-font),sans-serif", fontSize: 18, lineHeight: "28px", color: "rgba(255,255,255,0.6)" }}>
          Tell us where you want to go — we&apos;ll engineer the product that gets you there.
        </p>

        <a
          href="#contact"
          className="btn"
          style={{ display: "inline-flex", alignItems: "center", gap: 14, marginTop: 42, padding: "17px 20px 17px 34px", borderRadius: 999, background: "linear-gradient(90deg, #F4772E 0%, #EF2B62 55%, #E9238E 100%)", color: "#fff", fontFamily: "var(--primary-font),sans-serif", fontSize: 18, fontWeight: 600, boxShadow: "0 18px 40px rgba(238,42,104,0.35)" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 24px 50px rgba(238,42,104,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 18px 40px rgba(238,42,104,0.35)"; }}
        >
          Start your project
          <span style={{ width: 30, height: 30, borderRadius: "50%", background: "#fff", color: "#E9238E", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }} aria-hidden>
            →
          </span>
        </a>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 64 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#a855f7,#3b82f6,#2dd4bf)", display: "inline-flex", alignItems: "center", justifyContent: "center" }} aria-hidden>
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: 15, fontWeight: 800, color: "#fff" }}>N</span>
            </span>
            <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: 22, color: "#fff", letterSpacing: "-0.3px" }}>
              <span style={{ fontWeight: 800 }}>Nxtstack</span>
              <span style={{ fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>·solutions</span>
            </span>
          </span>
          <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
            © 2026 Nxtstack Solutions. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
