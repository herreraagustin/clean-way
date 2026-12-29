import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  error?: string;
}

function Input({ label, icon, error, className = "", ...rest }: InputProps) {
  const id = useId();

  const inputClasses = [
    "w-full rounded-lg border bg-surface-low py-3 text-sm text-primary",
    "placeholder:text-outline outline-none transition-colors",
    "focus:border-primary focus:ring-2 focus:ring-primary-container",
    icon ? "pl-10 pr-4" : "px-4",
    error ? "border-error" : "border-outline-variant",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-primary">
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline">
            {icon}
          </span>
        )}
        <input id={id} className={inputClasses} {...rest} />
      </div>

      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}

export default Input;