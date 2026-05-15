export default function Input({ label = "Input", type = "text", name = "input" }) {
  return (
    <label className="input-field">
      {/* Antigravity: build the final input UI here. */}
      <span>{label}</span>
      <input type={type} name={name} placeholder="Placeholder input" />
    </label>
  );
}
