import React from "react";
import { Button, Typography } from "@trumio/trumio-design-system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Input } from "@trumio/trumio-design-system";
import { TrumioLogo, TrumioName } from "@trumio/trumio-design-system";

interface ResetPasswordProps {
  onSubmit: (otp: string) => Promise<void>;
  onBackToSignIn: () => void;
  isSubmitting: boolean;
}

interface PasswordFormData {
  password: string;
  confirmPassword: string;
}

const passwordSchema = yup.object().shape({
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-zA-Z]/, "Password must contain at least one letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(
      /[@$!%*?&]/,
      "Password must contain at least one special character"
    ),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
  //   email: yup
  //     .string()
  //     .email("Invalid email")
  //     .required("Email is required"),
});

const ResetPassword: React.FC<ResetPasswordProps> = ({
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
  } = useForm<PasswordFormData>({
    resolver: yupResolver(passwordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const handleFormSubmit = async (data: PasswordFormData) => {
    await onSubmit(data.password);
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
          Reset Password
        </Typography>
        <Typography size="14" variant="regular" className="text-grey-500 mt-2">
          Enter your new password
        </Typography>
      </div>

      <div className="mb-2">
        <Input
          label="New Password"
          placeholder="Enter your new password"
          type="password"
          value={watch("password")}
          onchange={(e) => setValue("password", e)}
          hasError={!!errors.password}
          errorMessage={errors.password?.message}
        />
      </div>
      <div className="mb-2">
        <Input
          label="Confirm Password"
          placeholder="Confirm your new password"
          type="password"
          value={watch("confirmPassword")}
          onchange={(e) => setValue("confirmPassword", e)}
          hasError={!!errors.confirmPassword}
          errorMessage={errors.confirmPassword?.message}
        />
      </div>
      <Button
        variant="primary"
        className="w-full mt-6"
        // type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Resetting..." : "Reset Password"}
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

export default ResetPassword;
