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
  error?: boolean;
}

const TextButton: React.FC<TextButtonProps> = ({
  text,
  onClick,
  icon,
  bgDark = false,
  className = "",
  disabled = false,
  iconPosition = "left",
  error = false,
}) => {
  const getButtonStyle = () => {
    if (disabled && error) return "opacity-50 text-error-disabled";
    if (disabled) return "opacity-50 text-primary-disabled";
    if (error) return "cursor-pointer text-error hover:bg-error/10";
    return `cursor-pointer ${bgDark ? "text-primary hover:text-white hover:bg-primary" : "text-primary hover:bg-primary-light"}`;
  };

  const getIconContainerClass = () => {
    if (disabled && error)
      return `${Styles.iconContainer} bg-error-disabled/10`;
    if (disabled) return `${Styles.iconContainer} bg-primary-disabled/10`;
    if (error) return `${Styles.iconContainer} bg-error/10`;
    return `${Styles.iconContainer} ${bgDark ? "bg-primary" : "bg-primary-light"}`;
  };

  return (
    <button
      className={`${Styles.primaryIconText} ${className} ${getButtonStyle()}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && iconPosition === "left" && (
        <span className={getIconContainerClass()}>{icon}</span>
      )}
      <span className={Styles.text}>{text}</span>
      {icon && iconPosition === "right" && (
        <span className={getIconContainerClass()}>{icon}</span>
      )}
    </button>
  );
};

export default TextButton;
