export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', textAlign: 'left' }}>
          <div>
            <h4 style={{ color: 'var(--sb-black)', marginBottom: '1rem', fontSize: '1rem' }}>About Us</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="/about" style={{ color: '#666' }}>Our Heritage</a></li>
              <li><a href="/about" style={{ color: '#666' }}>Coffeehouse</a></li>
              <li><a href="/about" style={{ color: '#666' }}>Our Company</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'var(--sb-black)', marginBottom: '1rem', fontSize: '1rem' }}>Customer Service</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="/contact" style={{ color: '#666' }}>Contact Us</a></li>
              <li><a href="/locations" style={{ color: '#666' }}>Find a Store</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'var(--sb-black)', marginBottom: '1rem', fontSize: '1rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="/menu" style={{ color: '#666' }}>Menu</a></li>
              <li><a href="/rewards" style={{ color: '#666' }}>Rewards</a></li>
            </ul>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--sb-gray-dark)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© {new Date().getFullYear()} Starbucks Basic. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: '#666' }}>Privacy Policy</a>
            <span style={{ color: '#ccc' }}>|</span>
            <a href="#" style={{ color: '#666' }}>Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
