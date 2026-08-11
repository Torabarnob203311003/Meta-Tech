// Reusable pill-shaped call-to-action button.
const Button = ({ children, href = "#", variant = "primary", className = "", ...rest }) => {
  const base = "inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold whitespace-nowrap";
  const variants = {
    primary: "bg-accent text-primary hover:opacity-90",
    dark: "bg-primary text-white hover:bg-primary/90",
    ghost: "bg-transparent text-white border border-white/30 hover:bg-white/10"
  };

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
};

export default Button;
