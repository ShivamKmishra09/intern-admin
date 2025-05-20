import { Button, Input, Typography } from "@trumio/trumio-design-system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import routes from "@/routes";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

interface VerifyCredentialsProps {
  onSubmit: (data: { email: string; password: string }) => Promise<void>;
  isSubmitting: boolean;
}

interface SigninFormData {
  email: string;
  password: string;
}

const signinSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const VerifyCredentials: React.FC<VerifyCredentialsProps> = ({
  onSubmit,
  isSubmitting,
}) => {
  const {
    handleSubmit,
    // formState: { errors },
    watch,
    setValue,
  } = useForm<SigninFormData>({
    mode: "onChange",
    resolver: yupResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();
  const handleForgotPassword = () => {
    navigate(routes.forgotPassword.path);
  };

  return (
    <form className="space-y-4">
      <Input
        label="Email"
        placeholder="Enter your email"
        onchange={(e) => setValue("email", e)}
        value={watch("email")}
      />

      <Input
        label="Password"
        placeholder="Enter your password"
        type="password"
        onchange={(e) => setValue("password", e)}
        value={watch("password")}
      />

      <div className="flex justify-end">
        <Typography
          size="14"
          variant="regular"
          className="text-primary cursor-pointer"
          onClick={handleForgotPassword}
        >
          Forgot Password?
        </Typography>
      </div>

      <Button
        variant="primary"
        className="w-full mt-6"
        disabled={isSubmitting}
        onClick={handleSubmit(onSubmit, (error) => {
          console.log(error);
        })}
      >
        {isSubmitting ? "Signing In..." : "Sign In"}
      </Button>

      <div className="text-center mt-4">
        <Typography size="14" variant="regular" className="text-grey-500">
          Don't have an account?{" "}
          <Link
            to={routes.signup.path}
            className="text-primary font-medium cursor-pointer"
          >
            Sign Up
          </Link>
        </Typography>
      </div>
    </form>
  );
};

export default VerifyCredentials;
