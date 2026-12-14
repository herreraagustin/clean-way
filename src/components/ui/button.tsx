import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "medium" | "small";
  fullWidth?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-transparent font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variantClasses = {
  primary: "bg-primary text-surface hover:enabled:bg-primary-hover",
  secondary:
    "bg-sky-container text-primary border-outline-variant hover:enabled:bg-primary-container",
  ghost: "bg-transparent text-primary hover:enabled:bg-surface-container",
};

const sizeClasses = {
  medium: "px-6 py-3 text-sm",
  small: "px-4 py-2 text-[13px]",
};

function Button({
  children,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;