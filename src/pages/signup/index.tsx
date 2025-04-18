/* eslint-disable react/react-in-jsx-scope */
import {
  Button,
  Input,
  InputPhone,
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Mail, Lock, User, Phone } from "react-feather";
import { useState } from "react";

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const signupSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const Signup = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SignupFormData>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);
    try {
      // Handle signup logic here
      console.log("Form data:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneChange = (value: string) => {
    setValue("phone", value, { shouldValidate: true });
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
            Create an Account
          </Typography>
          <Typography
            size="14"
            variant="regular"
            className="text-grey-500 mt-2"
          >
            Join our community and start your journey
          </Typography>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input
                label="First Name"
                placeholder="Enter first name"
                {...register("firstName")}
              />
            </div>
            <div>
              <Input
                label="Last Name"
                placeholder="Enter last name"
                {...register("lastName")}
              />
            </div>
          </div>

          <Input
            label="Email"
            placeholder="Enter your email"
            {...register("email")}
          />

          <InputPhone
            label="Phone Number"
            placeholder="Enter your phone number"
            value={watch("phone")}
            onchange={handlePhoneChange}
            errorMessage={errors.phone?.message}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            type="password"
            {...register("password")}
          />

          <Input
            label="Confirm Password"
            placeholder="Confirm your password"
            type="password"
            {...register("confirmPassword")}
          />

          <Button
            variant="primary"
            className="w-full mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Account..." : "Sign Up"}
          </Button>

          <div className="text-center mt-4">
            <Typography size="14" variant="regular" className="text-grey-500">
              Already have an account?{" "}
              <a href="/login" className="text-primary font-medium">
                Log In
              </a>
            </Typography>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
