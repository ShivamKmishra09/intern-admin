/* eslint-disable react/react-in-jsx-scope */
import {
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { useState } from "react";
import VerifyCredentials from "./components/VerifyCredentials";
import VerifyOtp from "./components/VerifyOtp";
import { signInService, verifySignInOtpService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";

const Signin = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitCredentials = async (data: {
    email: string;
    password: string;
  }) => {
    setIsSubmitting(true);
    try {
      // Handle signin logic here
      console.log("Credentials data:", data);
      // Simulate API call
      setEmail(data.email);
      setPassword(data.password);
      const response = await signInService(data.email, data.password);
      if (response && response.status === 200) {
        showToastMessage(
          ToastType.SUCCESS,
          response?.data.message || "OTP sent to your email"
        );
        setStep("otp");
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "Signin failed"
        );
      }
      // Store email for the next step

      // Move to OTP step
    } catch (error) {
      console.error("Signin error:", error);
      showToastMessage(ToastType.ERROR, "Signin failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmitOtp = async (otp: string) => {
    setIsSubmitting(true);
    try {
      // Handle OTP verification logic here
      console.log("OTP data:", otp);
      console.log("Email:", email);

      const response = await verifySignInOtpService(email, otp);
      if (response && response.status === 200) {
        showToastMessage(
          ToastType.SUCCESS,
          response.data.message || "OTP verified successfully"
        );
        setIsSubmitting(false);
        navigate(routes.dashboard.path);
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "OTP verification failed"
        );
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      showToastMessage(
        ToastType.ERROR,
        "OTP verification failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resendOtp = async () => {
    setIsSubmitting(true);
    try {
      // Handle OTP resend logic here
      console.log("Resending OTP to:", email);

      const response = await signInService(email, password);
      if (response && response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.message);
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "OTP resend failed"
        );
      }
    } catch (error) {
      console.error("OTP resend error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-grey-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrumioLogo
              height={40}
              width={40}
              logoLowerColor="#23DFEB"
              logoCenterColor="#15D1F2"
              logoUpperColor="#00B2FF"
            />
            <TrumioName width={120} height={30} color="#4294D1" />
          </div>
          <Typography size="24" variant="semibold" className="text-grey-900">
            {step === "credentials" ? "Sign In" : "Verify OTP"}
          </Typography>
          <Typography
            size="14"
            variant="regular"
            className="text-grey-500 mt-2"
          >
            {step === "credentials"
              ? "Welcome back! Please enter your details"
              : "Enter the verification code sent to your email"}
          </Typography>
        </div>

        {step === "credentials" ? (
          <VerifyCredentials
            onSubmit={onSubmitCredentials}
            isSubmitting={isSubmitting}
          />
        ) : (
          <VerifyOtp
            onSubmit={onSubmitOtp}
            onResendOtp={resendOtp}
            onBackToSignIn={() => setStep("credentials")}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  );
};

export default Signin;
