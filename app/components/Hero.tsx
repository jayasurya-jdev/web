"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative"
      style={{ height: "100vh", background: "transparent", zIndex: 1 }}
    >
      {/* ── Fixed background (stays pinned while content scrolls) ── */}

      {/* Dark base */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, background: "#0d0d0d" }} />

      {/* Graph-paper grid */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          backgroundImage: `linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)`,
          backgroundSize: "52px 52px",
        }}
      />

      {/* Radial dark vignette */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 70% 55% at 50% 50%, transparent 30%, rgba(13,13,13,0.55) 100%)",
        }}
      />

      {/* Device mockups */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 0, pointerEvents: "none" }}>
        <Image
          src="/hero-devices.webp"
          alt="Template previews"
          width={1920}
          height={900}
          className="w-full object-cover object-top"
          style={{ mixBlendMode: "screen" }}
          priority
        />
      </div>

      {/* ── Scrolling content (inside hero stacking context z-index:1) ── */}

      {/* Watermark "500+" */}
      <span
        className="absolute select-none pointer-events-none leading-none"
        style={{
          zIndex: 1,
          fontFamily: "var(--alt-font), sans-serif",
          fontWeight: 900,
          fontSize: "clamp(130px, 20vw, 300px)",
          color: "rgba(255,255,255,0.045)",
          top: "38%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          letterSpacing: "-6px",
          whiteSpace: "nowrap",
          animation: "fadeIn 1s cubic-bezier(0.37,0,0.63,1) 0.2s both",
        }}
        aria-hidden
      >
        120+
      </span>

      {/* Squiggly — top right */}
      <div
        className="absolute pointer-events-none"
        style={{
          zIndex: 1,
          top: "calc(50% - 13vw)",
          left: "calc(50% + 8vw)",
          animation: "float 2000ms linear 500ms infinite alternate both",
        }}
      >
        <Image src="/hero-devices-2.webp" alt="" width={44} height={44} className="w-9 h-9 md:w-12 md:h-12" aria-hidden />
      </div>

      {/* Squiggly — lower left */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{
          zIndex: 1,
          top: "calc(50% + 8vw)",
          left: "calc(50% - 18vw)",
          animation: "float 2000ms linear 1200ms infinite alternate both",
        }}
      >
        <Image src="/hero-devices-2.webp" alt="" width={28} height={28} className="w-6 h-6 opacity-75" aria-hidden />
      </div>

      {/* Main content */}
      <div
        className="flex flex-col items-center justify-center text-center px-5"
        style={{ height: "100%", paddingTop: "96px", position: "relative", zIndex: 1 }}
      >
        <h1
          style={{
            fontFamily: "var(--alt-font), sans-serif",
            fontSize: "clamp(1.8rem, 3.5vw, 4.375rem)",
            lineHeight: 1.1,
            fontWeight: 800,
            letterSpacing: "-1.5px",
            color: "#ffffff",
            maxWidth: "780px",
            animation: "fadeInUp 0.8s cubic-bezier(0.37,0,0.63,1) 0.3s both",
          }}
        >
          We build web &amp; mobile products that move fast and scale further.
        </h1>

        <p
          style={{
            fontFamily: "var(--primary-font), sans-serif",
            fontSize: "16px",
            lineHeight: "30px",
            fontWeight: 400,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "430px",
            marginTop: "22px",
            marginBottom: 0,
            animation: "fadeInUp 0.8s cubic-bezier(0.37,0,0.63,1) 0.5s both",
          }}
        >
          Nxtstack Solutions is a product engineering studio — strategy, design, and full-stack development for teams that can&apos;t afford to ship slow.
        </p>

        <div
          className="flex items-center flex-wrap justify-center"
          style={{ gap: "16px", marginTop: "40px", animation: "fadeInUp 0.8s cubic-bezier(0.37,0,0.63,1) 0.7s both" }}
        >
          <a
            href="#contact"
            className="btn flex items-center"
            style={{ gap: "10px", padding: "14px 30px", background: "#ffffff", color: "#0d0d0d", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "all 400ms cubic-bezier(0.37,0,0.63,1)" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            Start your project
            <span style={{ width: "22px", height: "22px", borderRadius: "9999px", background: "#0d0d0d", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="9" height="9" viewBox="0 0 9 9" fill="white"><path d="M2.5 1.5l4 3-4 3V1.5z" /></svg>
            </span>
          </a>

          <a
            href="#work"
            className="btn"
            style={{ padding: "14px 30px", background: "#000000", color: "#ffffff", fontSize: "14px", fontWeight: 600, border: "1.5px solid rgba(255,255,255,0.28)", textDecoration: "none", transition: "all 400ms cubic-bezier(0.37,0,0.63,1)" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#000000"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)"; }}
          >
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}
