"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

type AuthMode = "login" | "register";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");
    setError("");

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const body =
      mode === "login"
        ? { email, password, rememberMe }
        : { name, email, password };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.details?.[0]?.message || data.error || "Authentication failed.");
        return;
      }

      setMessage(mode === "login" ? "Signed in successfully." : "Account created successfully.");
      window.dispatchEvent(new Event("auth-changed"));
      router.push("/account");
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
      >
        {mode === "register" ? (
          <Input
            label="Full name"
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={name}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
            required
          />
        ) : null}
        <Input
          label="Email address"
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
          required
          minLength={mode === "register" ? 8 : undefined}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.9rem",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <label
            style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
              cursor: mode === "login" ? "pointer" : "default",
              color: mode === "login" ? "var(--sb-black)" : "#777",
            }}
          >
            <input
              type="checkbox"
              checked={rememberMe}
              disabled={mode !== "login"}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setRememberMe(event.target.checked)}
              style={{ width: "auto", accentColor: "var(--sb-green)" }}
            />
            Keep me signed in
          </label>
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            style={{
              color: "var(--sb-green)",
              textDecoration: "underline",
              fontWeight: "600",
              border: 0,
              background: "transparent",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {mode === "login" ? "Create account" : "Sign in instead"}
          </button>
        </div>

        {error ? <p style={{ color: "#b00020", fontWeight: "600" }}>{error}</p> : null}
        {message ? <p style={{ color: "var(--sb-green)", fontWeight: "600" }}>{message}</p> : null}

        <Button
          variant="primary"
          type="submit"
          disabled={isLoading}
          style={{
            width: "100%",
            padding: "1rem",
            fontSize: "1.1rem",
            marginTop: "1rem",
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          {isLoading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <div
        style={{
          textAlign: "center",
          marginTop: "2rem",
          paddingTop: "2rem",
          borderTop: "1px solid var(--sb-gray-dark)",
        }}
      >
        <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>
          Join Starbucks Rewards
        </h3>
        <p style={{ color: "#666", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
          Create a local account to access the basic rewards dashboard for this demo.
        </p>
        <Button
          variant="secondary"
          type="button"
          onClick={() => setMode("register")}
          style={{ width: "100%" }}
        >
          Join Now
        </Button>
      </div>
    </>
  );
}
