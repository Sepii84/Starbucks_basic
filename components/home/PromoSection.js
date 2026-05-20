import Link from "next/link";

export default function PromoSection() {
  return (
    <section className="split-grid" style={{ gap: 0, borderRadius: '8px', overflow: 'hidden', backgroundColor: 'var(--sb-gray)', marginBottom: '4rem' }}>
      <div style={{ padding: 'clamp(2rem, 6vw, 4rem) clamp(1.25rem, 4vw, 3rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--sb-green-dark)', lineHeight: '1.1' }}>
          Earn Free Coffee
        </h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#444' }}>
          Join our rewards program today. Earn stars on every purchase and redeem them for free drinks, food, and more.
        </p>
        <div>
          <Link href="/rewards" className="button button-primary">
            Learn More
          </Link>
        </div>
      </div>
      <div style={{ background: 'var(--sb-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <span style={{ color: 'var(--sb-white)', fontSize: '1.5rem', fontWeight: 'bold', opacity: 0.8 }}>Rewards Image</span>
      </div>
    </section>
  );
}
