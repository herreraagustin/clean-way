import type { ReactNode } from "react";

export type badgeVariant = "category" | "success" | "error" | "info";

interface badgeProps {
    children: ReactNode;
    variant?: badgeVariant;
    icon?: ReactNode;
    className?: string;
}

const baseClasses =
"inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold";

const variantClasses: Record<badgeVariant, string> = {
  category: "bg-sky-container text-primary",
  success: "bg-success-container text-success",
  error: "bg-error-container text-error",
  info: "bg-primary-container text-primary",
};

function badge({
    children,
    variant = "category",
    icon,
    className ="",
}: badgeProps) {
    const classes = [baseClasses, variantClasses[variant], className]
    .filter(Boolean)
    .join(" ");

    return (
        <span className={classes}>
            {icon}
            {children}
        </span>
    );
}

export default badge;