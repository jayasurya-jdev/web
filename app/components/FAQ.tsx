"use client";
import { useState } from "react";

const faqs = [
  {
    q: "How much does a web or mobile app cost?",
    a: "It depends on scope, but most of our projects land between $15k and $80k. After a free discovery call we give you a fixed quote broken into milestones — no hourly surprises, and the price you sign is the price you pay.",
  },
  {
    q: "How long does it take to build an app?",
    a: "A typical MVP ships in 8–14 weeks from kickoff. Complex platforms take longer, simple products less. You get a week-by-week timeline during discovery, and weekly demos so you can see progress instead of waiting for a big reveal.",
  },
  {
    q: "Who owns the source code?",
    a: "You do — 100%. Full IP and source-code ownership transfers to you, including designs, documentation, and infrastructure setup. You're never locked in to us.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes 30 days of free post-launch support. After that, most clients move to a maintenance plan covering monitoring, updates, and continuous improvements — or we hand everything over to your in-house team with full documentation.",
  },
  {
    q: "Can you take over an existing app or codebase?",
    a: "Yes. We start with a code audit to map the current state, risks, and quick wins, then propose a plan — whether that's a rescue, a gradual refactor, or new feature development on top of what you have.",
  },
  {
    q: "How do we communicate during the project?",
    a: "You get a dedicated project manager, a shared Slack channel, and weekly demo calls. Our dashboards are open — you always know exactly where your project stands, what's done, and what's next.",
  },
];

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: "1px solid #e4e4e4" }}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px",
          padding: "22px 4px", background: "transparent", border: "none", cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "17px", fontWeight: 700, color: "#232323", lineHeight: 1.4 }}>
          {q}
        </span>
        <span
          aria-hidden
          style={{
            width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0,
            border: "1px solid #e4e4e4", background: open ? "#232323" : "#fff",
            color: open ? "#fff" : "#232323",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "14px", transition: "all 300ms ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 350ms cubic-bezier(0.37,0,0.63,1)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "15px", lineHeight: "27px", color: "#717580", margin: "0 40px 24px 4px" }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" style={{ background: "#fff", padding: "110px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "64px", alignItems: "start" }}>

          {/* Left: heading */}
          <div>
            <span style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "11px", fontWeight: 600, color: "#717580",
              letterSpacing: "0.15em", textTransform: "uppercase",
              display: "block", marginBottom: "14px",
            }}>
              FAQ
            </span>
            <h2 style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "clamp(2rem,3.5vw,3.2rem)",
              fontWeight: 800, letterSpacing: "-0.5px", color: "#232323",
              lineHeight: 1.08, margin: "0 0 20px",
            }}>
              Questions we hear<br />before every project.
            </h2>
            <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "16px", lineHeight: "30px", color: "#717580", margin: "0 0 28px" }}>
              Still unsure about something? Ask us directly — a real engineer answers every inquiry within one business day.
            </p>
            <a
              href="#contact"
              className="btn"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px", background: "#232323", color: "#fff",
                fontSize: "14px", fontWeight: 600, textDecoration: "none",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2946f3"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#232323"; }}
            >
              Ask your question
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>

          {/* Right: accordion */}
          <div style={{ borderTop: "1px solid #e4e4e4" }}>
            {faqs.map((f, i) => (
              <FAQItem
                key={f.q}
                q={f.q}
                a={f.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
