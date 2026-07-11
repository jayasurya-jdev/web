"use client";
import { useState } from "react";

const contactDetails = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.18 11.2 19.79 19.79 0 0 1 1.08 2.55 2 2 0 0 1 3.04.38h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 14.92z"/>
      </svg>
    ),
    label: "Phone",
    value: "+1 (555) 000-1234",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "Email",
    value: "hello@nxtstack.solutions",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location",
    value: "San Francisco, CA — Remote-first",
  },
];

const projectTypes = [
  "Web Application", "Mobile App", "Design System",
  "MVP / Prototype", "Enterprise Platform", "Other",
];

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "10px", color: "#fff",
    fontFamily: "var(--primary-font),sans-serif", fontSize: "14px",
    outline: "none", transition: "border-color 300ms ease",
    boxSizing: "border-box",
  };

  return (
    <section id="contact" style={{ background: "#0d0d0d", padding: "110px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "80px", alignItems: "start" }}>

          {/* Left: info */}
          <div>
            <span style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.15em", textTransform: "uppercase",
              display: "block", marginBottom: "14px",
            }}>
              Contact Us
            </span>

            <h2 style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "clamp(2rem,3.5vw,3.2rem)",
              fontWeight: 800, letterSpacing: "-0.5px", color: "#fff",
              lineHeight: 1.08, margin: "0 0 22px",
            }}>
              Let&apos;s build something<br />great together.
            </h2>

            <p style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "16px", lineHeight: "30px",
              color: "rgba(255,255,255,0.5)", margin: "0 0 48px",
            }}>
              Tell us about your project and we&apos;ll get back to you within 24 hours with a detailed proposal.
            </p>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "48px" }}>
              {contactDetails.map(d => (
                <div key={d.label} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "rgba(255,255,255,0.6)",
                  }}>
                    {d.icon}
                  </div>
                  <div>
                    <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.35)", display: "block", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "2px" }}>
                      {d.label}
                    </span>
                    <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
                      {d.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Response time badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(46,187,121,0.12)", border: "1px solid rgba(46,187,121,0.25)",
              borderRadius: "9999px", padding: "8px 16px",
            }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2ebb79", display: "block", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "13px", color: "#2ebb79", fontWeight: 600 }}>
                We reply within 24 hours
              </span>
            </div>
          </div>

          {/* Right: form */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px", padding: "40px",
          }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>✅</div>
                <h3 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "#fff", margin: "0 0 10px" }}>
                  Message received!
                </h3>
                <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: 0 }}>
                  We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "rgba(41,70,243,0.6)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Email</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "rgba(41,70,243,0.6)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Project Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(41,70,243,0.6)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                  >
                    <option value="" style={{ background: "#1a1a1a" }}>Select a project type...</option>
                    {projectTypes.map(t => (
                      <option key={t} value={t} style={{ background: "#1a1a1a" }}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project — what you're building, your timeline, and your goals..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ ...inputStyle, resize: "vertical", lineHeight: "22px" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(41,70,243,0.6)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    padding: "15px 28px",
                    background: "#2946f3", color: "#fff", border: "none",
                    borderRadius: "9999px", cursor: "pointer",
                    fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", fontWeight: 600,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    transition: "all 400ms cubic-bezier(0.37,0,0.63,1)",
                    marginTop: "4px",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = "#1a34d4";
                    el.style.transform = "translateY(-1px)";
                    el.style.boxShadow = "0 8px 24px rgba(41,70,243,0.35)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = "#2946f3";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  Send message
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
