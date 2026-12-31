import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "purple" | "white" | "outline" | "dot";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

export default function Button({ variant = "purple", icon, className = "", children, type = "button", ...props }: ButtonProps) {
  const baseClass = variant === "dot" ? "dot" : `button button-${variant}`;
  return (
    <button {...props} type={type} className={`${baseClass}${className ? ` ${className}` : ""}`}>
      {icon}
      {children}
    </button>
  );
}
