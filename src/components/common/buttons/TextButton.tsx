import React from "react";
import Styles from "@/components/common/buttons/styles.module.css";

export default function TextButton(props: Props) {
  const {
    text,
    onClick,
    icon,
    bgDark = false,
    className,
    disabled = false,
  } = props;
  return (
    <button
      className={`${Styles.primaryIconText} ${className ?? ""} ${
        disabled
          ? "opacity-50"
          : `cursor-pointer ${bgDark ? "" : "hover:bg-primary-light"}`
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && (
        <span
          className={`${Styles.iconContainer} ${bgDark ? "bg-primary" : "bg-primary-light"}`}
        >
          {icon}
        </span>
      )}
      <span className={Styles.text}>{text}</span>
    </button>
  );
}

type Props = {
  text: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void; // onClick handler with event type
  icon?: React.ReactNode;
  bgDark?: boolean;
  className?: string;
  disabled?: boolean;
};
