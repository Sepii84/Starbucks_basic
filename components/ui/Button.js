export default function Button({ children = "Button", type = "button" }) {
  return (
    <button className="button" type={type}>
      {/* Antigravity: build the final button UI here. */}
      {children}
    </button>
  );
}
