/* eslint-disable react/react-in-jsx-scope */

import { FaCog } from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi";

const Talents = () => {
  return (
    <div className="flex items-center justify-center h-full w-full p-6">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl w-full text-center">
        <div className="mb-6 flex justify-center">
          <FaCog
            className="text-[#4294D1] w-16 h-16 animate-spin"
            style={{ animationDuration: "10s" }}
          />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Under Construction
        </h1>
        <p className="text-xl text-[#4294D1] font-semibold mb-4">
          Talents Page
        </p>

        <p className="text-gray-600 mb-6">
          We&apos;re working hard to bring you an amazing experience. Our team
          is developing this page and it will be available soon.
        </p>

        <div className="flex items-center justify-center mb-6 text-[#4294D1]">
          <BiTimeFive className="w-5 h-5 mr-2" />
          <span className="font-medium">Coming Soon</span>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Thank you for your patience! Check back for exciting updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Talents;
