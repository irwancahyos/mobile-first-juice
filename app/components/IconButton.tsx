import type { ButtonHTMLAttributes } from "react";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> & {
  icon: string;
  label: string;
  iconWidth: number;
  iconHeight: number;
  className?: string;
};

export default function IconButton({ icon, label, iconWidth, iconHeight, className = "", type = "button", ...props }: IconButtonProps) {
  return (
    <button {...props} type={type} className={className} aria-label={label}>
      <img src={icon} width={iconWidth} height={iconHeight} alt="" />
    </button>
  );
}
