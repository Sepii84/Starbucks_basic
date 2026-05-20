export default function AboutPage() {
  const values = [
    {
      icon: "Coffee",
      title: "Quality Coffee",
      desc: "We source flavorful Arabica-style beans for a familiar coffee shop menu experience.",
    },
    {
      icon: "Planet",
      title: "Sustainability",
      desc: "This BASIC demo keeps the product story simple while preserving a responsible coffee brand tone.",
    },
    {
      icon: "People",
      title: "Community",
      desc: "The site is built around approachable ordering, account tools, and customer contact workflows.",
    },
  ];

  return (
    <div>
      <section className="hero-panel" style={{ borderRadius: 0, marginBottom: 0 }}>
        <h1
          style={{
            fontSize: "clamp(2rem, 8vw, 3rem)",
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
          Starbucks Basic is a demo coffee shop website inspired by familiar
          cafe flows: browsing drinks, managing an account, placing simple
          orders, and keeping store content fresh.
        </p>
      </section>

      <section
        className="split-grid"
        style={{
          maxWidth: "1200px",
          margin: "4rem auto",
          padding: "0 2rem",
          alignItems: "center",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "800",
              marginBottom: "1.5rem",
              color: "var(--sb-green-dark)",
            }}
          >
            A Focused BASIC Build
          </h2>
          <p style={{ color: "#555", lineHeight: "1.8", marginBottom: "1rem" }}>
            This project keeps the classic green, white, and black coffee shop
            feel while focusing on core full-stack basics: authentication,
            menu management, orders, account settings, and contact messages.
          </p>
          <p style={{ color: "#555", lineHeight: "1.8" }}>
            It is not affiliated with Starbucks Corporation and does not include
            payment processing, delivery logistics, or enterprise features.
          </p>
        </div>
        <div
          style={{
            background: "var(--sb-gray)",
            borderRadius: "8px",
            minHeight: "320px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#777",
            fontWeight: "700",
            fontSize: "1rem",
            textAlign: "center",
            padding: "2rem",
          }}
        >
          Starbucks Basic demo experience
        </div>
      </section>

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
            Everything in this BASIC version is guided by practical, usable flows.
          </p>
          <div className="card-grid">
            {values.map((v) => (
              <div key={v.title} className="card" style={{ textAlign: "center", padding: "2.5rem 2rem" }}>
                <div style={{ fontSize: "0.9rem", marginBottom: "1rem", fontWeight: 800, color: "var(--sb-green)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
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
