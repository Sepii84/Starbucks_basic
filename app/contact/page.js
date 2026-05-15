"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <div>
      {/* Page header */}
      <section
        style={{
          background: "var(--sb-gray)",
          padding: "3rem 2rem",
          borderBottom: "1px solid var(--sb-gray-dark)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              marginBottom: "0.5rem",
            }}
          >
            Contact Us
          </h1>
          <p style={{ color: "#666" }}>
            We'd love to hear from you. Fill out the form and we'll get back to
            you shortly.
          </p>
        </div>
      </section>

      {/* Body */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "3rem auto",
          padding: "0 2rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "start",
        }}
      >
        {/* Form */}
        <div>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "2rem",
            }}
          >
            Send a Message
          </h2>
          <form
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <Input label="Full Name" type="text" id="contact-name" placeholder="Your full name" />
            <Input label="Email Address" type="email" id="contact-email" placeholder="you@example.com" />
            <Input label="Subject" type="text" id="contact-subject" placeholder="What is your message about?" />
            
            <div className="input-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Write your message here..."
                style={{
                  resize: "vertical",
                  fontFamily: "inherit",
                  fontSize: "1rem",
                }}
              />
            </div>
            <Button
              variant="primary"
              style={{ marginTop: "0.5rem", alignSelf: "flex-start", padding: "0.85rem 2rem" }}
            >
              Send Message
            </Button>
          </form>
        </div>

        {/* Contact info */}
        <div style={{ paddingTop: "0.5rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "2rem",
            }}
          >
            Our Information
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {[
              {
                icon: "📍",
                label: "Address",
                value: "2401 Utah Ave S, Seattle, WA 98134, USA",
              },
              {
                icon: "📞",
                label: "Phone",
                value: "+1 (800) 782-7282",
              },
              {
                icon: "✉️",
                label: "Email",
                value: "customerservice@starbucks.com",
              },
              {
                icon: "🕐",
                label: "Hours",
                value: "Mon – Fri: 6:00 AM – 9:00 PM\nSat – Sun: 7:00 AM – 8:00 PM",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                  padding: "1.25rem",
                  background: "var(--sb-gray)",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
                <div>
                  <p
                    style={{
                      fontWeight: "700",
                      marginBottom: "0.25rem",
                      fontSize: "0.9rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "var(--sb-green)",
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      color: "#555",
                      whiteSpace: "pre-line",
                      fontSize: "0.95rem",
                    }}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
