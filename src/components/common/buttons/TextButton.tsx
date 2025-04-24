import React from "react";
import Styles from "@/components/common/buttons/styles.module.css";

interface TextButtonProps {
  text: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  icon?: React.ReactNode;
  bgDark?: boolean;
  className?: string;
  disabled?: boolean;
  iconPosition?: "left" | "right";
}

const TextButton: React.FC<TextButtonProps> = ({
  text,
  onClick,
  icon,
  bgDark = false,
  className = "",
  disabled = false,
  iconPosition = "left",
}) => {
  const iconContainerClass = `${Styles.iconContainer} ${
    bgDark ? "bg-primary" : "bg-primary-light"
  }`;

  return (
    <button
      className={`${Styles.primaryIconText} ${className} ${
        disabled
          ? "opacity-50"
          : `cursor-pointer ${bgDark ? "text-primary hover:text-white hover:bg-primary" : "text-primary hover:bg-primary-light"}`
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && iconPosition === "left" && (
        <span className={iconContainerClass}>{icon}</span>
      )}
      <span className={Styles.text}>{text}</span>
      {icon && iconPosition === "right" && (
        <span className={iconContainerClass}>{icon}</span>
      )}
    </button>
  );
};

export default TextButton;
