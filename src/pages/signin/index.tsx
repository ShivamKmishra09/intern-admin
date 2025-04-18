/* eslint-disable react/react-in-jsx-scope */
import {
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { useState } from "react";
import VerifyCredentials from "./components/VerifyCredentials";
import VerifyOtp from "./components/VerifyOtp";

const Signin = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");

  const onSubmitCredentials = async (data: {
    email: string;
    password: string;
  }) => {
    setIsSubmitting(true);
    try {
      // Handle signin logic here
      console.log("Credentials data:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store email for the next step
      setEmail(data.email);

      // Move to OTP step
      setStep("otp");
    } catch (error) {
      console.error("Signin error:", error);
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Redirect to dashboard or home page after successful verification
      // window.location.href = "/dashboard";
    } catch (error) {
      console.error("OTP verification error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resendOtp = async () => {
    try {
      // Handle OTP resend logic here
      console.log("Resending OTP to:", email);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success message
      alert("OTP has been resent to your email");
    } catch (error) {
      console.error("OTP resend error:", error);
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
