import { Input } from "@trumio/trumio-design-system";
import { useState } from "react";
/* eslint-disable react/react-in-jsx-scope */

const AddressForm = () => {
  const [useCorporateAddress, setUseCorporateAddress] = useState(true);

  return (
    <div className="rounded-xl bg-white p-8 w-full border border-gray-200">
      <div className="text-xl font-bold text-gray-900">Address Information</div>
      <div className="flex flex-col gap-4">
        <Input
          type="text"
          label="Corporate Address"
          placeholder="Street Address"
          lableClassname="font-medium"
          className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
        />
        <div className="flex items-center gap-4 w-full">
          <div className="w-1/3">
            <Input
              type="text"
              placeholder="City"
              className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
            />
          </div>
          <div className="w-1/3">
            <Input
              type="text"
              placeholder="State/Province"
              className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
            />
          </div>
          <div className="w-1/3">
            <Input
              type="text"
              placeholder="ZIP/Postal Code"
              className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
            />
          </div>
        </div>
        <Input
          type="text"
          placeholder="Country"
          className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
        />
        <div className="flex items-center space-x-2 my-1">
          {/* <Checkbox
              checked={useCorporateAddress}
              onChange={() => setUseCorporateAddress(!useCorporateAddress)}
            /> */}
          <input
            type="checkbox"
            checked={useCorporateAddress}
            onChange={() => setUseCorporateAddress(!useCorporateAddress)}
            className="h-4 w-4 text-blue-600 border-gray-300 "
          />
          <label htmlFor="useCorporate" className="text-gray-700 font-medium">
            Use corporate address as billing address
          </label>
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
