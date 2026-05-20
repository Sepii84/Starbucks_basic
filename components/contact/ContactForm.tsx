"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatusMessage("");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.details?.[0]?.message || data.error || "Unable to send message.");
        return;
      }

      setStatusMessage("Thanks, your message was saved.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Input
        label="Full Name"
        type="text"
        id="contact-name"
        name="name"
        placeholder="Your full name"
        value={name}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
        required
      />
      <Input
        label="Email Address"
        type="email"
        id="contact-email"
        name="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
        required
      />
      <Input
        label="Subject"
        type="text"
        id="contact-subject"
        name="subject"
        placeholder="What is your message about?"
        value={subject}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setSubject(event.target.value)}
      />

      <div className="input-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Write your message here..."
          value={message}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
          required
          minLength={10}
          style={{
            resize: "vertical",
            fontFamily: "inherit",
            fontSize: "1rem",
          }}
        />
      </div>

      {error ? <p style={{ color: "#b00020", fontWeight: "600" }}>{error}</p> : null}
      {statusMessage ? (
        <p style={{ color: "var(--sb-green)", fontWeight: "600" }}>{statusMessage}</p>
      ) : null}

      <Button
        variant="primary"
        type="submit"
        disabled={isLoading}
        className="mobile-full"
        style={{
          marginTop: "0.5rem",
          alignSelf: "flex-start",
          padding: "0.85rem 2rem",
          opacity: isLoading ? 0.7 : 1,
        }}
      >
        {isLoading ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
