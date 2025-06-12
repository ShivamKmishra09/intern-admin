/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { ToastType } from "@/constraints/enums/core-enums";
import routes from "@/routes/index";
import {
  createOtpService,
  validateInvitationService,
  verifyOtpService,
} from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Button,
  Input,
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as yup from "yup";
import VerifyOtp from "./components/VeriftyOtp";
import { parseInvitationToken } from "@/utils/parsing-utils";
import { logout } from "@/utils/core-utils";
interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  countryCode: string;
  phone: string;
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
  countryCode: yup.string().required("Country code is required"),
  phone: yup.string().required("Phone number is required"),
});

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invitationId, setInvitationId] = useState("");
  const [invitationToken, setInvitationToken] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [invitationError, setInvitationError] = useState("");

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    getValues,
    trigger,
  } = useForm<SignupFormData>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      countryCode: "+91", // Default country code, can be changed as needed
      phone: "",
    },
  });

  useEffect(() => {
    const validateInvitation = async () => {
      setIsLoading(true);
      const queryParams = new URLSearchParams(location.search);
      const token = queryParams.get("invitation_token");
      if (token) {
        setInvitationToken(token);
        try {
          const response = await validateInvitationService(token);
          const { invitationId, email } = parseInvitationToken(
            response?.data.data
          );
          setInvitationId(invitationId);
          setValue("email", email);
          setIsLoading(false);
        } catch (error) {
          setInvitationError("Invalid invitation token.");
          setIsLoading(false);
        }
      } else {
        setInvitationError("Invitation token is required.");
        setIsLoading(false);
      }
    };
    validateInvitation();
  }, [setValue, location.search]);

  const onVerifyOtp = async (otp: string) => {
    await onSubmit(getValues(), otp);
  };
  const onSubmit = async (data: SignupFormData, otpFromChild?: string) => {
    setIsSubmitting(true);

    try {
      await logout(undefined, undefined, { showToast: false });
      if (!invitationToken || !invitationId) {
        showToastMessage(ToastType.ERROR, "Invalid invitation.");
        setIsSubmitting(false);
        return;
      }
      const name = data.firstName + " " + data.lastName;
      const response = await verifyOtpService(
        otpFromChild ?? "",
        name,
        data.password,
        data.phone,
        data.countryCode,
        invitationToken
      );
      // console.log("OTP verification response:", response);
      if (response && response.status === 200) {
        setIsOtpVerified(true);
        showToastMessage(
          ToastType.SUCCESS,
          response.data.message || "Account created successfully"
        );
        navigate(routes.dashboard.path);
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
      const response = await createOtpService(invitationId);
      // console.log("OTP response:", response);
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

  const handleMainFormSubmit = async (data: SignupFormData) => {
    await onSubmit(data);
  };

  const handleSendOtpWithValidation = async () => {
    const isValid = await trigger();
    if (isValid) {
      await handleSendOtp();
    } else {
      showToastMessage(ToastType.ERROR, "Please fill in all required fields.");
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-grey-50">
        <Typography size="18" variant="regular">
          Loading...
        </Typography>
      </div>
    );
  }

  if (invitationError) {
    return (
      <div className="h-screen flex items-center justify-center bg-grey-50">
        <div className="max-w-md p-8 bg-white rounded-lg shadow-md text-center">
          <Typography size="18" variant="semibold" className="text-red-600">
            {invitationError}
          </Typography>
          <Link
            to={routes.signin.path}
            className="text-primary font-medium cursor-pointer block mt-4"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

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

        <form
          onSubmit={handleSubmit(handleMainFormSubmit)}
          className="space-y-4"
        >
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
                      required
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
                      required
                    />
                  </>
                )}
              />
            </div>
          </div>
          <div className="flex flex-row gap-4">
            <div className="w-23">
              <Controller
                name="countryCode"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    label="Country Code"
                    placeholder="Enter your country code"
                    value={field.value || ""}
                    onchange={field.onChange}
                    hasError={errors.countryCode ? true : false}
                    errorMessage={errors.countryCode?.message}
                    required
                  />
                )}
              />
            </div>
            <div className="w-full">
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    label="Phone"
                    placeholder="Enter your phone number"
                    value={field.value || ""}
                    onchange={field.onChange}
                    hasError={errors.phone ? true : false}
                    errorMessage={errors.phone?.message}
                    required
                  />
                )}
              />
            </div>
          </div>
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
                  required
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
                  required
                />
              </>
            )}
          />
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
                  className="border-primary bg-primary-light/50"
                />
              </>
            )}
          />
          {!isOtpSent && (
            <Button
              variant="primary"
              className="w-full mt-2"
              onClick={handleSendOtpWithValidation}
              disabled={isOtpLoading}
            >
              {isOtpLoading ? "Sending OTP..." : "Send OTP"}
            </Button>
          )}

          {isOtpSent && !isOtpVerified && (
            <VerifyOtp
              onSubmit={onVerifyOtp}
              onResendOtp={handleSendOtp}
              isSubmitting={isSubmitting}
            />
          )}

          <div className="text-center mt-4">
            <Typography size="14" variant="regular" className="text-grey-500">
              Already have an account?{" "}
              {/* <Link ="/signin" className="text-primary font-medium">
                Sign In
              </a> */}
              <Link
                to={routes.signin.path}
                className="text-primary font-medium cursor-pointer"
              >
                Sign In
              </Link>
            </Typography>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
