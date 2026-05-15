export default function SectionTitle({ title, subtitle, className = "" }) {
  return (
    <div className={`section-title-wrapper ${className}`} style={{ marginBottom: '2rem' }}>
      <h2 className="section-title" style={{ marginBottom: subtitle ? '0.5rem' : '0', paddingBottom: '0.5rem', borderBottom: '1px solid var(--sb-gray-dark)' }}>{title}</h2>
      {subtitle && <p style={{ color: '#666', fontSize: '1.1rem' }}>{subtitle}</p>}
    </div>
  );
}
