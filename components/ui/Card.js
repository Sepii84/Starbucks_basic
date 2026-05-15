export default function Card({ children }) {
  return (
    <article className="card">
      {/* Antigravity: build the final card UI here. */}
      {children || <p>Card placeholder.</p>}
    </article>
  );
}
