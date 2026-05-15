import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <section className="page-shell" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ width: '100%', maxWidth: '500px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '3rem', borderRadius: '12px', border: '1px solid var(--sb-gray-dark)', background: 'var(--sb-white)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', textAlign: 'center', marginBottom: '2rem' }}>Sign In or Create an Account</h1>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Input label="Email address" type="email" id="email" placeholder="Enter your email" />
          <Input label="Password" type="password" id="password" placeholder="Enter your password" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: 'auto', accentColor: 'var(--sb-green)' }} />
              Keep me signed in
            </label>
            <a href="#" style={{ color: 'var(--sb-green)', textDecoration: 'underline', fontWeight: '600' }}>Forgot your password?</a>
          </div>
          <Button variant="primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }}>Sign In</Button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--sb-gray-dark)' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Join Starbucks Rewards</h3>
          <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Join Starbucks® Rewards to earn free food and drinks, get free refills, pay and order with your phone, and more.</p>
          <Button variant="secondary" style={{ width: '100%' }}>Join Now</Button>
        </div>
      </div>
    </section>
  );
}
