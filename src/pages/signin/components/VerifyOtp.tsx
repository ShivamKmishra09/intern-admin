import React, { useState } from "react";
import { Button, Typography } from "@trumio/trumio-design-system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

interface VerifyOtpProps {
  onSubmit: (otp: string) => Promise<void>;
  onResendOtp: () => Promise<void>;
  onBackToSignIn: () => void;
  isSubmitting: boolean;
}

interface OtpFormData {
  otp: string;
}

const otpSchema = yup.object().shape({
  otp: yup
    .string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits"),
});

const VerifyOtp: React.FC<VerifyOtpProps> = ({
  onSubmit,
  onResendOtp,
  onBackToSignIn,
  isSubmitting,
}) => {
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);

  const {
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<OtpFormData>({
    resolver: yupResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handleOtpChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d*$/.test(value)) return;

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value.slice(0, 1);
    setOtpValues(newOtpValues);

    // Update the form value
    setValue("otp", newOtpValues.join(""));

    // Auto-focus next input if current input is filled
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    if (!/^\d*$/.test(pastedData)) return;

    const digits = pastedData.slice(0, 6).split("");
    const newOtpValues = [...otpValues];

    digits.forEach((digit, index) => {
      if (index < 6) newOtpValues[index] = digit;
    });

    setOtpValues(newOtpValues);
    setValue("otp", newOtpValues.join(""));

    // Focus the next empty input or the last input
    const lastFilledIndex = Math.min(digits.length - 1, 5);
    const nextInput = document.getElementById(`otp-input-${lastFilledIndex}`);
    if (nextInput) nextInput.focus();
  };

  const handleFormSubmit = async (data: OtpFormData) => {
    await onSubmit(data.otp);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="mb-2">
        <Typography size="14" variant="regular" className="text-grey-700 mb-2">
          Enter 6-digit OTP
        </Typography>
        <div className="flex justify-between gap-2">
          {otpValues.map((value, index) => (
            <input
              key={index}
              id={`otp-input-${index}`}
              type="text"
              value={value}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="w-14 h-14 text-center text-xl border border-grey-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              maxLength={1}
              autoComplete="off"
            />
          ))}
        </div>
        {errors.otp && (
          <Typography size="12" variant="regular" className="text-red-500 mt-1">
            {errors.otp.message}
          </Typography>
        )}
      </div>

      <div className="flex justify-center mt-2">
        <Typography
          size="14"
          variant="regular"
          className="text-primary cursor-pointer"
          onClick={onResendOtp}
        >
          Didn't receive code? Resend
        </Typography>
      </div>

      <Button
        variant="primary"
        className="w-full mt-6"
        disabled={isSubmitting || otpValues.join("").length !== 6}
        onClick={handleSubmit(handleFormSubmit)}
      >
        {isSubmitting ? "Verifying..." : "Verify & Sign In"}
      </Button>

      <div className="text-center mt-4">
        <Typography
          size="14"
          variant="regular"
          className="text-grey-500 cursor-pointer"
          onClick={onBackToSignIn}
        >
          Back to Sign In
        </Typography>
      </div>
    </form>
  );
};

export default VerifyOtp;
