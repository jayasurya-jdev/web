"use client";

const testimonials = [
  {
    quote: "They took our vague idea and turned it into a product our users love. Delivered ahead of schedule with zero hand-holding needed.",
    name: "Sarah Mitchell",
    role: "CEO, Launchpad SaaS",
    initials: "SM",
    color: "#2946f3",
  },
  {
    quote: "The attention to detail in both design and code is unlike anything we've seen from an agency. Our conversion rate jumped 40% in the first month.",
    name: "Daniel Osei",
    role: "Product Lead, Finova",
    initials: "DO",
    color: "#10b981",
  },
  {
    quote: "We hired them for a mobile app. What we got was a full product partner who genuinely cared about our users.",
    name: "Priya Nair",
    role: "Founder, Healthify",
    initials: "PN",
    color: "#f59e0b",
  },
  {
    quote: "Rebuilt our entire e-commerce platform in 10 weeks. Clean code, stunning UI, and the team communicated every step of the way.",
    name: "Lucas Brennan",
    role: "CTO, Vaulted Commerce",
    initials: "LB",
    color: "#8b5cf6",
  },
  {
    quote: "Best development investment we've ever made. The dashboard they built saves our ops team 20 hours a week.",
    name: "Amara Diallo",
    role: "COO, Meridian Logistics",
    initials: "AD",
    color: "#ec4899",
  },
  {
    quote: "From wireframe to App Store in 14 weeks. They balanced speed and quality in a way I didn't think was possible.",
    name: "Tom Eriksson",
    role: "Founder, Trackr",
    initials: "TE",
    color: "#06b6d4",
  },
  {
    quote: "They don't just build what you ask for — they ask why, then build something better. That mindset changed our product.",
    name: "Yuki Tanaka",
    role: "Head of Product, Skye Platform",
    initials: "YT",
    color: "#f97316",
  },
  {
    quote: "Our real estate app now has 50k users. None of that happens without the team's relentless focus on performance and UX.",
    name: "Claudia Reyes",
    role: "CEO, NestFind",
    initials: "CR",
    color: "#14b8a6",
  },
];

// Split into two rows, second row reversed for opposite scroll direction
const row1 = testimonials.slice(0, 4);
const row2 = [...testimonials.slice(4), ...testimonials.slice(0, 4)].reverse();

function TestimonialCard({
  t,
}: {
  t: (typeof testimonials)[0];
}) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: "340px",
        background: "#fff",
        border: "1.5px solid #ebebeb",
        borderRadius: "18px",
        padding: "28px 30px",
        marginRight: "20px",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      {/* Quote mark */}
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "3.5rem",
          lineHeight: 1,
          color: t.color,
          marginBottom: "4px",
          opacity: 0.35,
          userSelect: "none",
        }}
      >
        "
      </div>
      {/* Quote text */}
      <p
        style={{
          fontFamily: "var(--primary-font),sans-serif",
          fontSize: "15px",
          lineHeight: "26px",
          color: "#3d3d3d",
          margin: "0 0 24px",
          fontStyle: "normal",
        }}
      >
        {t.quote}
      </p>
      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: t.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "0.04em",
            }}
          >
            {t.initials}
          </span>
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--alt-font),sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "#232323",
              letterSpacing: "-0.2px",
            }}
          >
            {t.name}
          </div>
          <div
            style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "12px",
              color: "#717580",
              marginTop: "1px",
            }}
          >
            {t.role}
          </div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  cards,
  direction = "left",
  duration = 40,
}: {
  cards: typeof testimonials;
  direction?: "left" | "right";
  duration?: number;
}) {
  // Duplicate for seamless loop
  const doubled = [...cards, ...cards];
  const animName = direction === "left" ? "marqueeLeft" : "marqueeRight";

  return (
    <div
      style={{
        display: "flex",
        overflow: "hidden",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          animation: `${animName} ${duration}s linear infinite`,
          willChange: "transform",
        }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} />
        ))}
      </div>

      <style>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      style={{
        padding: "110px 0",
        background: "#f7f7f5",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div className="mx-auto px-6 mb-14 text-center" style={{ maxWidth: "1200px" }}>
        <span
          style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            color: "#717580",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "14px",
          }}
        >
          Client Stories
        </span>
        <h2
          style={{
            fontFamily: "var(--alt-font),sans-serif",
            fontSize: "clamp(2rem,3.5vw,3.438rem)",
            fontWeight: 800,
            letterSpacing: "-0.5px",
            color: "#232323",
            lineHeight: 1.08,
            margin: "0 auto 18px",
            maxWidth: "560px",
          }}
        >
          Trusted by teams building the future.
        </h2>
        <p
          style={{
            fontFamily: "var(--primary-font),sans-serif",
            fontSize: "16px",
            lineHeight: "28px",
            color: "#717580",
            maxWidth: "440px",
            margin: "0 auto",
          }}
        >
          From early-stage startups to scaling enterprises — our clients ship faster, retain more users, and come back for the next build.
        </p>
      </div>

      {/* Dual marquee rows */}
      <div className="flex flex-col gap-5">
        <MarqueeRow cards={row1} direction="left" duration={38} />
        <MarqueeRow cards={row2} direction="right" duration={44} />
      </div>

      {/* Bottom trust bar */}
      <div className="mx-auto px-6 mt-14 text-center" style={{ maxWidth: "1200px" }}>
        <div
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
          style={{
            background: "#fff",
            border: "1.5px solid #ebebeb",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}
        >
          {/* Stars */}
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#fbbf24">
                <path d="M7 1l1.5 4H13L9.5 7.5l1.5 4L7 9.5 3 11.5l1.5-4L1 5h4.5L7 1z"/>
              </svg>
            ))}
          </div>
          <span
            style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              color: "#232323",
            }}
          >
            4.9 / 5
          </span>
          <span
            style={{
              width: 1,
              height: 14,
              background: "#e4e4e4",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: "var(--primary-font),sans-serif",
              fontSize: "13px",
              color: "#717580",
            }}
          >
            from 150+ verified client reviews
          </span>
        </div>
      </div>
    </section>
  );
}
