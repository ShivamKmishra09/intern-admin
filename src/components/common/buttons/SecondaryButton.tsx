// Parent should be a client component for this to work

import React from "react";
import Styles from "@/components/common/buttons/styles.module.css";
import Spinner from "@/components/common/spinners/GenericSpinner";
import classNames from "classnames";

export default function SecondaryButton(props: ButtonProps) {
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
    if (isDisabled && error) return Styles.secondaryDisabledButtonRed;
    if (isDisabled) return Styles.secondaryDisabledButtonBlue;
    if (error) return Styles.secondaryEnabledButtonRed;
    return Styles.secondaryEnabledButtonBlue;
  };

  return (
    <button
      disabled={isDisabled}
      onClick={onClick}
      className={`${Styles.baseButton} ${getButtonStyle()} ${className || ""}`}
    >
      {loading ? (
        <Spinner className={classNames({ "border-error": error })} />
      ) : (
        children
      )}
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
