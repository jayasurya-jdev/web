"use client";

const projects = [
  {
    id: 1,
    tag: "Fintech · SaaS",
    title: "Finova",
    desc: "AI-powered personal finance platform with real-time portfolio analytics and automated investment insights — 80k active users and growing.",
    bg: "from-slate-950 via-indigo-950 to-violet-900",
    accent: "#a5b4fc",
    span: "col-span-2 row-span-2",
    textSize: "1.6rem",
  },
  {
    id: 2,
    tag: "Mobile · Healthcare",
    title: "Healthify",
    desc: "Telemedicine app connecting 50k patients with specialists in under 3 minutes.",
    bg: "from-teal-950 via-emerald-900 to-cyan-800",
    accent: "#6ee7b7",
    span: "col-span-1 row-span-1",
    textSize: "1.1rem",
  },
  {
    id: 3,
    tag: "SaaS · Logistics",
    title: "Trackr",
    desc: "Fleet intelligence dashboard for 200+ logistics companies — 34% reduction in idle time.",
    bg: "from-amber-950 via-orange-900 to-amber-800",
    accent: "#fde68a",
    span: "col-span-1 row-span-1",
    textSize: "1.1rem",
  },
  {
    id: 4,
    tag: "Web · AI",
    title: "NestFind",
    desc: "AI-driven property search with 50k monthly active buyers.",
    bg: "from-sky-700 via-blue-700 to-blue-500",
    accent: "#bae6fd",
    span: "col-span-1 row-span-1",
    textSize: "1.1rem",
  },
  {
    id: 5,
    tag: "B2B · Platform",
    title: "Skye Platform",
    desc: "Remote collaboration tool for engineering teams — $2M ARR in year one.",
    bg: "from-violet-950 via-purple-900 to-fuchsia-800",
    accent: "#e9d5ff",
    span: "col-span-2 row-span-1",
    textSize: "1.3rem",
  },
];

export default function Projects() {
  return (
    <section id="work" className="bg-white" style={{ padding: "80px 0 110px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "11px", fontWeight: 600, color: "#717580", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "12px" }}>
              Our Work
            </span>
            <h2 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "clamp(2rem,3.5vw,3.438rem)", fontWeight: 800, letterSpacing: "-0.5px", color: "#232323", lineHeight: 1.08, margin: 0 }}>
              Projects we're<br />proud of.
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 self-start md:self-auto"
            style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "14px", fontWeight: 600, color: "#232323", borderBottom: "1.5px solid #232323", paddingBottom: "2px", transition: "all 400ms cubic-bezier(0.37,0,0.63,1)", whiteSpace: "nowrap" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#2946f3"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#2946f3"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#232323"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#232323"; }}
          >
            View all projects
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Bento grid — 3 columns, 3 rows */}
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "280px 220px 220px" }}
        >
          {/* Card 1 — large, col 1-2, row 1-2 */}
          <ProjectCard p={projects[0]} style={{ gridColumn: "1 / 3", gridRow: "1 / 3" }} />

          {/* Card 2 — col 3, row 1 */}
          <ProjectCard p={projects[1]} style={{ gridColumn: "3 / 4", gridRow: "1 / 2" }} />

          {/* Card 3 — col 3, row 2 */}
          <ProjectCard p={projects[2]} style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }} />

          {/* Card 4 — col 1, row 3 */}
          <ProjectCard p={projects[3]} style={{ gridColumn: "1 / 2", gridRow: "3 / 4" }} />

          {/* Card 5 — col 2-3, row 3 */}
          <ProjectCard p={projects[4]} style={{ gridColumn: "2 / 4", gridRow: "3 / 4" }} />
        </div>

      </div>
    </section>
  );
}

function ProjectCard({ p, style }: { p: typeof projects[0]; style: React.CSSProperties }) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${p.bg} overflow-hidden relative cursor-pointer`}
      style={{ ...style, transition: "all 400ms cubic-bezier(0.37,0,0.63,1)" }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.015)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.2)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
    >
      {/* Noise overlay for depth */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }} />

      {/* Tag pill */}
      <div className="absolute top-5 left-5">
        <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.7)", background: "rgba(255,255,255,0.12)", padding: "4px 10px", borderRadius: "9999px", letterSpacing: "0.08em", textTransform: "uppercase", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.15)" }}>
          {p.tag}
        </span>
      </div>

      {/* Arrow */}
      <div className="absolute top-5 right-5">
        <div style={{ width: "32px", height: "32px", borderRadius: "9999px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 10L10 2M10 2H4M10 2v6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)" }}>
        <h3 style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: p.textSize, fontWeight: 800, color: "#fff", lineHeight: 1.15, margin: "0 0 6px", letterSpacing: "-0.5px" }}>
          {p.title}
        </h3>
        <p style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.65)", margin: 0, lineHeight: "20px" }}>
          {p.desc}
        </p>
      </div>
    </div>
  );
}
