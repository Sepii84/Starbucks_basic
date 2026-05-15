import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-section" style={{ background: 'var(--sb-green-dark)', color: 'var(--sb-white)', padding: '5rem 2rem', borderRadius: '12px', marginBottom: '3rem', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.1', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
          Crafted to Perfection
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', color: 'var(--sb-gray-dark)', fontWeight: '500' }}>
          Experience the finest coffee, expertly roasted and brewed just for you. Start your morning right or find your afternoon pick-me-up.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/menu" className="button button-primary" style={{ background: 'var(--sb-white)', color: 'var(--sb-green-dark)' }}>
            View Menu
          </Link>
          <Link href="/rewards" className="button button-secondary" style={{ borderColor: 'var(--sb-white)', color: 'var(--sb-white)' }}>
            Join Rewards
          </Link>
        </div>
      </div>
    </section>
  );
}
