// Parent should be a client component for this to work

import React from "react";
import Spinner from "@/components/common/spinners/GenericSpinner";
import Styles from "@/components/common/buttons/styles.module.css";

export default function PrimaryButton(props: ButtonProps) {
  const {
    children,
    onClick,
    loading = false,
    disabled,
    className,
    error = false,
  } = props;

  const isDisabled = disabled || loading;

  const getButtonStyle = () => {
    if (isDisabled && error) return Styles.primaryDisabledButtonRed;
    if (isDisabled) return Styles.primaryDisabledButtonBlue;
    if (error) return Styles.primaryEnabledButtonRed;
    return Styles.primaryEnabledButtonBlue;
  };

  return (
    <button
      disabled={isDisabled}
      onClick={onClick}
      className={`${Styles.baseButton} ${getButtonStyle()} ${className || ""}`}
    >
      {loading ? <Spinner className="border-white" /> : children}
    </button>
  );
}

type ButtonProps = {
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void; // onClick handler with event type
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  error?: boolean;
};
