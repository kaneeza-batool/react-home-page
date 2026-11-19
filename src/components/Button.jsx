// Reusable button: variant, size, disabled, optional icon, and ...rest for anything else
function Button({
  label,
  variant = "primary",
  size = "md",
  icon,
  disabled = false,
  type = "button",
  ...rest
}) {
  return (
    <button
      type={type}
      className={`ui-btn ui-btn--${variant} ui-btn--${size}`}
      disabled={disabled}
      {...rest}
    >
      {icon && (
        <span className="ui-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {label}
    </button>
  );
}

export default Button;
