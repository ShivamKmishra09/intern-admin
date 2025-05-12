import React from "react";
import { Button, Typography } from "@trumio/trumio-design-system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Input } from "@trumio/trumio-design-system";
import { TrumioLogo, TrumioName } from "@trumio/trumio-design-system";

interface SendOtpProps {
  onSubmit: (otp: string) => Promise<void>;
  onBackToSignIn: () => void;
  isSubmitting: boolean;
}

interface EmailFormData {
  email: string;
}

const emailSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

const SendOtp: React.FC<SendOtpProps> = ({
  onSubmit,
  onBackToSignIn,
  isSubmitting,
}) => {
  // const [email,setEmail]=useState("");
  const {
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<EmailFormData>({
    resolver: yupResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleFormSubmit = async (data: EmailFormData) => {
    await onSubmit(data.email);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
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
          Forgot Password ?
        </Typography>
        <Typography size="14" variant="regular" className="text-grey-500 mt-2">
          Enter your email to receive a verification code
        </Typography>
      </div>

      <div className="mb-2">
        <Input
          label="Email"
          placeholder="Enter your email"
          value={watch("email")}
          onchange={(e) => setValue("email", e)}
          hasError={!!errors.email}
          errorMessage={errors.email?.message}
        />
      </div>
      <Button
        variant="primary"
        className="w-full mt-6"
        // type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending OTP..." : "Send OTP"}
      </Button>
      <div className="text-center mt-4 flex flex-row items-center justify-center gap-1">
        <span>Already have an account?</span>
        <Button
          variant="text"
          className="text-primary cursor-pointer p-0 h-auto min-w-0"
          onClick={onBackToSignIn}
        >
          Sign In
        </Button>
      </div>
    </form>
  );
};

export default SendOtp;
