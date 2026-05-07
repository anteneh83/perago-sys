import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const variantClass =
    variant === "secondary"
      ? "btn btn-secondary"
      : variant === "danger"
      ? "btn btn-danger"
      : "btn btn-primary";

  return <button className={`${variantClass} ${className}`} {...props} />;
}
