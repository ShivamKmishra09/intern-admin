// import { Button, Input, Typography } from "@trumio/trumio-design-system";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
import { useState } from "react";
// import {
//   TrumioLogo,
//   TrumioName,
//   // Typography,
// } from "@trumio/trumio-design-system";
import VerifyOtp from "./components/VerifyOtp";
import SendOtp from "./components/SendOtp";
import ResetPassword from "./components/ResetPassword";
import { useNavigate } from "react-router-dom";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import {
  requestPasswordResetService,
  resetPasswordService,
  verifyPasswordResetOtpService,
} from "@/services/auth-services";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpSending, setIsOtpSending] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isOtpVerified, setisOtpVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [email, setEmail] = useState("");
  // const {
  //   handleSubmit,
  //   setValue,
  //   watch,
  //   formState: { errors },
  // } = useForm<{ email: string }>({
  //   resolver: yupResolver(schema),
  //   defaultValues: { email: "" },
  // });

  const onSendOtp = async (email: string) => {
    setIsOtpSending(true);
    try {
      console.log("Sending OTP to:", email);
      setEmail(email);
      const response = await requestPasswordResetService(email);
      if (!response) {
        showToastMessage(ToastType.ERROR, "Error sending OTP");
        setIsOtpSending(false);
        return;
      }
      if (response.status === 200) {
        setIsOtpSent(true);
        showToastMessage(ToastType.SUCCESS, response.data.message);
      } else {
        showToastMessage(ToastType.ERROR, response.data.message);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      showToastMessage(ToastType.ERROR, "Error sending OTP");
    } finally {
      setIsOtpSending(false);
    }
  };

  const onSubmitOtp = async (otp: string) => {
    setIsVerifying(true);
    try {
      // Handle OTP verification logic here
      console.log("OTP data:", otp);
      console.log("Email:", email);
      const response = await verifyPasswordResetOtpService(email, otp);
      if (!response) {
        showToastMessage(ToastType.ERROR, "Error verifying OTP");
        setIsVerifying(false);
        return;
      }
      if (response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.message);
      } else {
        showToastMessage(ToastType.ERROR, response.data.message);
      }
      setisOtpVerified(true);
    } catch (error) {
      console.error("OTP verification error:", error);
      showToastMessage(ToastType.ERROR, "Error verifying OTP");
    } finally {
      setIsVerifying(false);
    }
  };

  const resendOtp = async () => {
    setIsResending(true);
    try {
      // Handle OTP resend logic here
      console.log("Resending OTP to:");
      // Simulate API call
      const response = await requestPasswordResetService(email);
      if (!response) {
        showToastMessage(ToastType.ERROR, "Error resending OTP");
        setIsResending(false);
        return;
      }
      if (response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.message);
      } else {
        showToastMessage(ToastType.ERROR, response.data.message);
      }
    } catch (error) {
      console.error("OTP resend error:", error);
      showToastMessage(ToastType.ERROR, "Error resending OTP");
    } finally {
      setIsResending(false);
    }
  };

  const handleBackToSignin = () => {
    navigate("/signin");
  };

  const onResetPassword = async (password: string) => {
    setIsSubmitting(true);
    try {
      // Handle password reset logic here
      console.log("Resetting password to:", password);
      const response = await resetPasswordService(email, password);
      if (!response) {
        showToastMessage(ToastType.ERROR, "Error resetting password");
        setIsSubmitting(false);
        return;
      }
      if (response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.message);
      } else {
        showToastMessage(ToastType.ERROR, response.data.message);
      }
      setisOtpVerified(false);
      setIsOtpSent(false);
      setEmail("");
      setIsVerifying(false);
      showToastMessage(ToastType.SUCCESS, "Password reset successfully");
      // Redirect to signin page after successful password reset
      navigate("/signin");
    } catch (error) {
      console.error("Password reset error:", error);
      showToastMessage(ToastType.ERROR, "Error resetting password");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="h-screen flex items-center justify-center bg-grey-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <div className="space-y-4">
          {!isOtpSent && !isOtpVerified && (
            <SendOtp
              onSubmit={onSendOtp}
              onBackToSignIn={handleBackToSignin}
              isSubmitting={isOtpSending}
            />
          )}
          {isOtpSent && !isOtpVerified && (
            <VerifyOtp
              onSubmit={onSubmitOtp}
              onResendOtp={resendOtp}
              onBackToSignIn={handleBackToSignin}
              isSubmitting={isVerifying}
              isResending={isResending}
            />
          )}
          {isOtpVerified && (
            <ResetPassword
              onSubmit={onResetPassword}
              onBackToSignIn={handleBackToSignin}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
