export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  style = {},
  ...props
}) {
  return (
    <button
      className={`button button-${variant} ${className}`}
      type={type}
      disabled={disabled}
      style={{
        cursor: disabled ? "not-allowed" : undefined,
        opacity: disabled ? 0.65 : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
