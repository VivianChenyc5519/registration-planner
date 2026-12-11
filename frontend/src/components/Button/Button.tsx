import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonShape = "rounded" | "circle";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  width?: number;
  height?: number;
  shape?: ButtonShape;
  isLoading?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export function Button({
  width = 50,
  height = 50,
  isLoading = false,
  shape = "rounded",
  selected = false,
  onClick,
  children,
  disabled,
  className,
  style,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || isLoading}
      onClick={onClick}
      aria-pressed={selected}
      style={{ ...style, width, height }}
      className={[
        styles.btn,
        styles[shape],
        `${selected ? styles.selected : ""} `,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}
