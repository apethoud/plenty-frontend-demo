export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: {
  variant?: "primary" | "secondary";
} & React.ComponentProps<"button">) {
  const baseStyles =
    "rounded-lg px-6 py-2.5 text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-100 disabled:pointer-events-none disabled:opacity-50";

  const variantStyles =
    variant === "secondary"
      ? "border border-brand-600 bg-white text-brand-600 hover:bg-brand-100"
      : "bg-brand-600 text-white hover:bg-brand-800";

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
