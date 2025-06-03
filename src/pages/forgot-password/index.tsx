import { useState } from "react";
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
} from "@/services/auth-service";
import routes from "@/routes";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpSending, setIsOtpSending] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isOtpVerified, setisOtpVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [email, setEmail] = useState("");

  const onSendOtp = async (email: string) => {
    setIsOtpSending(true);
    try {
      setEmail(email);
      const response = await requestPasswordResetService(email);
      setIsOtpSent(true);
      showToastMessage(ToastType.SUCCESS, response?.data.message);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Error sending OTP"
      );
    } finally {
      setIsOtpSending(false);
    }
  };

  const onSubmitOtp = async (otp: string) => {
    setIsVerifying(true);
    try {
      const response = await verifyPasswordResetOtpService(email, otp);
      showToastMessage(ToastType.SUCCESS, response?.data.message);
      setisOtpVerified(true);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Error verifying OTP"
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const resendOtp = async () => {
    setIsResending(true);
    try {
      const response = await requestPasswordResetService(email);
      showToastMessage(ToastType.SUCCESS, response?.data.message);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Error resending OTP"
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleBackToSignin = () => {
    navigate(routes.signin.path);
  };

  const onResetPassword = async (password: string) => {
    setIsSubmitting(true);
    try {
      const response = await resetPasswordService(email, password);
      showToastMessage(ToastType.SUCCESS, response?.data.message);
      setIsSubmitting(false);
      setisOtpVerified(false);
      setIsOtpSent(false);
      setEmail("");
      setIsVerifying(false);
      // Redirect to signin page after successful password reset
      navigate(routes.signin.path);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Error resetting password"
      );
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
