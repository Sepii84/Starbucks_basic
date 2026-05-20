import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="page-shell" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <div className="surface" style={{ width: "100%", maxWidth: "500px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", padding: "clamp(1.25rem, 5vw, 3rem)", background: "var(--sb-white)" }}>
        <h1 style={{ fontSize: "clamp(1.6rem, 6vw, 2rem)", fontWeight: "800", textAlign: "center", marginBottom: "2rem" }}>Sign In or Create an Account</h1>
        <LoginForm />
      </div>
    </section>
  );
}
