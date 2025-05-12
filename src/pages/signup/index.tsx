/* eslint-disable react/react-in-jsx-scope */
import {
  Button,
  Input,
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState, useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { jwtDecode } from "jwt-decode";
import { useCoreStore } from "@/stores/core-store";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { createOtpService, verifyOtpService } from "@/services/auth-services";
import { useNavigate } from "react-router-dom";
import VerifyOtp from "./components/VeriftyOtp";

interface InvitationTokenPayload {
  email: string;
  user_id: string;
  token_type: string;
  iat: number;
  exp?: number;
}

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  // otp: string;
}

const signupSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/\d/, "Password must contain at least one digit")
    .matches(
      /[@$!%*?&#^()_\-+=]/,
      "Password must contain at least one special character"
    )
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
  // otp: yup
  //   .string()
  //   .required("OTP is required")
  //   .length(6, "OTP must be 6 digits"),
});

const Signup = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userId, setUserId] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [otp, setOtp] = useState("");

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm<SignupFormData>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      // otp: "",
    },
  });

  const userDetails = useCoreStore((state) => state.userDetails);
  if (userDetails) {
    //logout
  }

  const localFormData = useWatch({ control });
  const queryParams = new URLSearchParams(location.search);
  const requestToken = queryParams.get("invitation_token");

  useEffect(() => {
    if (requestToken) {
      const decodedToken = jwtDecode<InvitationTokenPayload>(requestToken);
      console.log(decodedToken);
      if (decodedToken) {
        const { email, user_id } = decodedToken;
        const expiryDate = decodedToken.exp
          ? new Date(decodedToken.exp * 1000)
          : null;
        const currentDate = new Date();

        if (expiryDate && expiryDate < currentDate) {
          console.error("Token has expired");
          showToastMessage(ToastType.ERROR, "Token has expired");
          return;
        }
        // Set the userId
        setUserId(user_id);

        if (email && email !== localFormData.email) {
          setValue("email", email);
        }
      }
    }
  }, [requestToken, setValue, localFormData?.email]);

  const onVerifyOtp = async (otp: string) => {
    setOtp(otp);
    await handleSubmit(onSubmit)();
  };
  const onSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);
    if (!userId) {
      showToastMessage(ToastType.ERROR, "Token has expired");
      return;
    }
    try {
      const name = data.firstName + " " + data.lastName;
      console.log(otp, name, userId, data.password);
      const response = await verifyOtpService(userId, otp, name, data.password);
      console.log("OTP verification response:", response);
      if (response && response.status === 200) {
        setIsOtpVerified(true);
        showToastMessage(
          ToastType.SUCCESS,
          response.data.message || "Account created successfully"
        );
        navigate("/signin");
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "Failed to verify OTP."
        );
      }
    } catch (error) {
      showToastMessage(ToastType.ERROR, "OTP verification failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendOtp = async () => {
    setIsOtpLoading(true);
    try {
      const response = await createOtpService(userId);
      console.log("OTP response:", response);
      // Check for a successful response (customize as per your service's return shape)
      if (response && response.status === 200) {
        setIsOtpSent(true);
        showToastMessage(
          ToastType.SUCCESS,
          response.data.message || "OTP sent successfully."
        );
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "Failed to send OTP."
        );
      }
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to send OTP.");
    } finally {
      setIsOtpLoading(false);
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
              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      label="First Name"
                      value={field.value || ""}
                      onchange={field.onChange}
                      placeholder="Enter first name"
                      hasError={errors.firstName ? true : false}
                      errorMessage={errors.firstName?.message}
                    />
                  </>
                )}
              />
            </div>
            <div>
              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      value={field.value || ""}
                      label="Last Name"
                      onchange={field.onChange}
                      placeholder="Enter last name"
                      hasError={errors.lastName ? true : false}
                      errorMessage={errors.lastName?.message}
                    />
                  </>
                )}
              />
            </div>
          </div>

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <>
                <Input
                  {...field}
                  label="Email"
                  placeholder="Enter your email"
                  value={field.value || ""}
                  disabled={true}
                />
              </>
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <>
                <Input
                  {...field}
                  label="Password"
                  placeholder="Enter your password"
                  value={field.value || ""}
                  type="password"
                  onchange={field.onChange}
                  hasError={errors.password ? true : false}
                  errorMessage={errors.password?.message}
                />
              </>
            )}
          />
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <>
                <Input
                  {...field}
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  type="password"
                  value={field.value || ""}
                  onchange={field.onChange}
                  hasError={errors.confirmPassword ? true : false}
                  errorMessage={errors.confirmPassword?.message}
                />
              </>
            )}
          />
          {!isOtpSent && (
            <Button
              variant="primary"
              className="w-full mt-2"
              onClick={handleSendOtp}
              disabled={isOtpLoading}
            >
              {isOtpLoading ? "Sending OTP..." : "Send OTP"}
            </Button>
          )}

          {isOtpSent && !isOtpVerified && (
            // <>
            //   <Controller
            //     name="otp"
            //     control={control}
            //     render={({ field }) => (
            //       <>
            //         <Input
            //           {...field}
            //           label="Enter OTP"
            //           placeholder="Enter the OTP sent to your email"
            //           value={field.value || ""}
            //           onchange={field.onChange}
            //           hasError={errors.otp ? true : false}
            //           errorMessage={errors.otp?.message}
            //         />
            //       </>
            //     )}
            //   />
            //   <Button
            //     variant="primary"
            //     className="w-full mt-6"
            //     onClick={handleSubmit(onSubmit)}
            //     disabled={isSubmitting}
            //   >
            //     {isSubmitting ? "Creating Account..." : "Verify & Sign Up"}
            //   </Button>
            // </>
            <VerifyOtp
              onSubmit={onVerifyOtp}
              onResendOtp={handleSendOtp}
              isSubmitting={isSubmitting}
            />
          )}

          <div className="text-center mt-4">
            <Typography size="14" variant="regular" className="text-grey-500">
              Already have an account?{" "}
              <a href="/signin" className="text-primary font-medium">
                Sign In
              </a>
            </Typography>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
