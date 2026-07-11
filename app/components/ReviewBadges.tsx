"use client";

// Placeholder ratings — replace with real profile links once listed on each platform
const platforms = [
  { name: "Clutch", accent: "#EF4335", rating: "4.9", reviews: 38, url: "#" },
  { name: "GoodFirms", accent: "#2946f3", rating: "4.8", reviews: 24, url: "#" },
  { name: "Google", accent: "#fd961e", rating: "5.0", reviews: 41, url: "#" },
];

function Stars({ color }: { color: string }) {
  return (
    <span aria-hidden style={{ color, fontSize: "15px", letterSpacing: "2px" }}>
      ★★★★★
    </span>
  );
}

export default function ReviewBadges() {
  return (
    <section style={{ background: "#f7f7f5", padding: "0 0 100px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1200px" }}>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" }}>
          {platforms.map(p => (
            <a
              key={p.name}
              href={p.url}
              aria-label={`${p.name} rating ${p.rating} out of 5 from ${p.reviews} reviews`}
              style={{
                display: "flex", alignItems: "center", gap: "18px",
                background: "#fff", borderRadius: "16px", padding: "20px 30px",
                border: "1px solid #e4e4e4", textDecoration: "none",
                minWidth: "280px", justifyContent: "center",
                transition: "all 300ms ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "20px", fontWeight: 800, color: "#232323", letterSpacing: "-0.3px" }}>
                {p.name}
              </span>
              <span style={{ width: "1px", height: "34px", background: "#e4e4e4" }} aria-hidden />
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontFamily: "var(--alt-font),sans-serif", fontSize: "18px", fontWeight: 800, color: "#232323" }}>{p.rating}</span>
                  <Stars color={p.accent} />
                </span>
                <span style={{ fontFamily: "var(--primary-font),sans-serif", fontSize: "12px", color: "#717580" }}>
                  Based on {p.reviews} reviews
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
