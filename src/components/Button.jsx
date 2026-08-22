import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-semibold tracking-wide transition-all duration-300 rounded-full";

const variants = {
  primary:
    "bg-flame text-cream px-7 py-3.5 hover:bg-flame-2 hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-flame/20",
  ghost:
    "border border-cream/30 text-cream px-7 py-3.5 hover:border-gold hover:text-gold",
  dark:
    "bg-char text-cream px-7 py-3.5 hover:bg-char-2 hover:scale-[1.03] active:scale-[0.98]",
  outlineChar:
    "border border-char/20 text-char px-6 py-3 hover:border-flame hover:text-flame",
};

export default function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  pulse = false,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${pulse ? "ember-pulse" : ""} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
