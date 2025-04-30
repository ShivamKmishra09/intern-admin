/* eslint-disable react/react-in-jsx-scope */
import {
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";
import { Home } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate(routes.home.path);
  };

  return (
    <div className="bg-white h-screen flex flex-col items-center justify-center bg-grey-50">
      <div className="flex items-center gap-2 mb-8">
        <TrumioLogo
          height={40}
          width={40}
          logoLowerColor="#23DFEB"
          logoCenterColor="#15D1F2"
          logoUpperColor="#00B2FF"
        />
        <TrumioName width={120} height={30} color="#4294D1" />
      </div>

      <div className="text-center mb-8">
        <Typography size="28" variant="semibold" className="text-grey-900 mb-2">
          404
        </Typography>
        <Typography size="16" variant="semibold" className="text-grey-700 mb-4">
          Page Not Found
        </Typography>
        <Typography
          size="14"
          variant="regular"
          className="text-grey-500 max-w-md"
        >
          The page you are looking for doesn't exist or has been moved.
        </Typography>
      </div>

      <PrimaryButton onClick={handleGoHome} className="px-8">
        Go to Home
      </PrimaryButton>
    </div>
  );
};

export default NotFound;
