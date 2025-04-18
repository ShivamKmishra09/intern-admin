/* eslint-disable react/react-in-jsx-scope */
import {
  Button,
  Input,
  InputPhone,
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import People from "./../../assets/signup.svg";

const Signup = () => {
  return (
    <div className="h-screen flex items-center">
      <div className="w-3/5 bg-[#D9F4FF] h-full flex items-center justify-center">
        <img src={People} alt="people" />
      </div>
      <div className="flex flex-col items-start gap-4 w-2/5 py-10 px-20">
        <div className="flex items-start gap-1">
          <TrumioLogo
            height={30}
            width={30}
            logoLowerColor="#23DFEB"
            logoCenterColor="#15D1F2"
            logoUpperColor="#00B2FF"
          />
          <TrumioName width={100} height={25} color="#4294D1" />
        </div>
        <Typography size="24" variant="semibold" className="text-gray-700">
          Sign up!
        </Typography>
        <div className="w-full flex flex-col gap-4">
          <Input
            type="email"
            label="Email"
            placeholder="Enter email ID"
            labelClassName="font-medium"
            className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
          />

          <InputPhone
            label="Phone number"
            placeholder="Enter phone number"
            className="bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
            labelStyle="bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
          />
        </div>
        <Button variant="primary" className="w-full bg-[#4294D1] mt-8">
          Agree & Sign up
        </Button>
        <div className="w-full flex flex-col gap-2">
          <Typography
            size="16"
            variant="regular"
            className="text-[#4294D1] text-center w-full"
          >
            Privacy policy & terms
          </Typography>
          <div className="w-full flex items-center justify-center">
            <div className="w-1/3 border border-t border-gray-300"></div>
            <span className="mx-4 text-[#4294D1] font-medium">Or</span>
            <div className="w-1/3 border border-t border-gray-300"></div>
          </div>
        </div>
        <Button variant="outline" className="w-full text-[#4294D1]">
          Sign up with Google
        </Button>
        <div className="w-full flex items-center gap-2 justify-center">
          <Typography
            size="16"
            variant="regular"
            className="text-gray-500 text-center"
          >
            Already have an account?
          </Typography>
          <Typography
            size="16"
            variant="regular"
            className="text-[#4294D1] text-center"
          >
            Sign in
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default Signup;
