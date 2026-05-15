export default function RewardsPage() {
  return (
    <div>
      <section style={{ background: 'var(--sb-green-dark)', color: 'var(--sb-white)', padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', textTransform: 'uppercase' }}>Starbucks® Rewards</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>Join today and start earning Stars for free food and drinks.</p>
        <button className="button button-primary" style={{ background: 'var(--sb-white)', color: 'var(--sb-green-dark)' }}>Join Now</button>
      </section>
      
      <section className="page-shell" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 className="section-title">Getting started is easy</h2>
        <p style={{ color: '#666', marginBottom: '3rem' }}>Earn Stars and get rewarded in a few easy steps.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid var(--sb-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--sb-green)', margin: '0 auto 1.5rem' }}>1</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Create an account</h3>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>To get started, join now. You can also join in the app to get access to the full range of Starbucks® Rewards benefits.</p>
          </div>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid var(--sb-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--sb-green)', margin: '0 auto 1.5rem' }}>2</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Order and pay how you'd like</h3>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>Use cash, credit/debit card or save some time and pay right through the app. You'll collect Stars all ways. Learn how</p>
          </div>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid var(--sb-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--sb-green)', margin: '0 auto 1.5rem' }}>3</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Earn Stars, get Rewards</h3>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>As you earn Stars, you can redeem them for Rewards—like free food, drinks, and more. Start redeeming with as little as 25 Stars!</p>
          </div>
        </div>
      </section>
    </div>
  );
}
