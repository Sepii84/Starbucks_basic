export default function AboutPage() {
  const values = [
    {
      icon: "☕",
      title: "Quality Coffee",
      desc: "We source only the finest Arabica beans from farms around the world, ensuring every cup meets our highest standards.",
    },
    {
      icon: "🌱",
      title: "Sustainability",
      desc: "We are committed to ethical sourcing, reducing waste, and working toward a greener planet for future generations.",
    },
    {
      icon: "🤝",
      title: "Community",
      desc: "We believe every neighborhood deserves a welcoming place to gather, connect, and be inspired.",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: "var(--sb-green-dark)",
          color: "var(--sb-white)",
          padding: "5rem 2rem",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "800",
            marginBottom: "1rem",
            textTransform: "uppercase",
          }}
        >
          Our Story
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            maxWidth: "700px",
            margin: "0 auto",
            opacity: 0.9,
            lineHeight: "1.7",
          }}
        >
          From a single store in Seattle's Pike Place Market to coffeehouses
          around the world, our story is one of passion, quality, and community.
        </p>
      </section>

      {/* Brand story */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0",
          maxWidth: "1200px",
          margin: "4rem auto",
          padding: "0 2rem",
          alignItems: "center",
        }}
      >
        <div style={{ paddingRight: "3rem" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "800",
              marginBottom: "1.5rem",
              color: "var(--sb-green-dark)",
            }}
          >
            Where It All Began
          </h2>
          <p style={{ color: "#555", lineHeight: "1.8", marginBottom: "1rem" }}>
            Starbucks opened its first store in 1971 in Seattle's Pike Place
            Market. What started as a small coffee bean retailer soon became a
            gathering place for the community — a "third place" between home and
            work.
          </p>
          <p style={{ color: "#555", lineHeight: "1.8" }}>
            Today, with thousands of locations across the globe, we still hold
            true to that original mission: to inspire and nurture the human
            spirit — one person, one cup, and one neighborhood at a time.
          </p>
        </div>
        <div
          style={{
            background: "var(--sb-gray)",
            borderRadius: "12px",
            height: "360px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#999",
            fontWeight: "600",
            fontSize: "1.1rem",
          }}
        >
          Brand Image Placeholder
        </div>
      </section>

      {/* Values */}
      <section
        style={{
          background: "var(--sb-gray)",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "800",
              marginBottom: "1rem",
            }}
          >
            Our Values
          </h2>
          <p style={{ color: "#666", marginBottom: "3rem" }}>
            Everything we do is guided by these core principles.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2rem",
            }}
          >
            {values.map((v) => (
              <div key={v.title} className="card" style={{ textAlign: "center", padding: "2.5rem 2rem" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                  {v.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    marginBottom: "0.75rem",
                  }}
                >
                  {v.title}
                </h3>
                <p style={{ color: "#666", lineHeight: "1.7", fontSize: "0.95rem" }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
