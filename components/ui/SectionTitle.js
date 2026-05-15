export default function SectionTitle({ title = "Section Title", subtitle }) {
  return (
    <div className="section-title">
      {/* Antigravity: build the final section title UI here. */}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}
