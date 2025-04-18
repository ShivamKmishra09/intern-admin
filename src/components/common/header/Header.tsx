/* eslint-disable react/react-in-jsx-scope */

import {
  TrumioLogo,
  TrumioName,
  Typography,
} from "@trumio/trumio-design-system";
// import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  return (
    <header className="w-full h-20 bg-white shadow-lg flex items-center justify-between p-8">
      <div className="flex items-center">
        {/* <GiHamburgerMenu color="#9E9E9E" size={28} /> */}
        <TrumioLogo
          height={30}
          width={30}
          logoLowerColor="#23DFEB"
          logoCenterColor="#15D1F2"
          logoUpperColor="#00B2FF"
        />
        <TrumioName width={100} height={20} color="#4294D1" />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-col justify-center items-end">
          <Typography tag="div" size="14" variant="medium">
            Reena Jains
          </Typography>
          <Typography tag="div" size="12" variant="regular">
            Talent
          </Typography>
        </div>
        <div className="size-12 rounded-full bg-gray-300 flex items-center justify-center">
          <Typography
            tag="span"
            size="20"
            variant="medium"
            className="text-white"
          >
            RJ
          </Typography>
        </div>
      </div>
    </header>
  );
};

export default Header;
