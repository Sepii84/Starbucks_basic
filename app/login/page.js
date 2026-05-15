import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="page-shell" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <div style={{ width: "100%", maxWidth: "500px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", padding: "3rem", borderRadius: "12px", border: "1px solid var(--sb-gray-dark)", background: "var(--sb-white)" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "800", textAlign: "center", marginBottom: "2rem" }}>Sign In or Create an Account</h1>
        <LoginForm />
      </div>
    </section>
  );
}
