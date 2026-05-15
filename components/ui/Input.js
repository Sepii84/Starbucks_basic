export default function Input({ label, type = "text", id, className = "", ...props }) {
  return (
    <div className={`input-field ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input type={type} id={id} {...props} />
    </div>
  );
}
