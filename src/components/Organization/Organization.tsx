/* eslint-disable react/react-in-jsx-scope */

import { Input, InputFile } from "@trumio/trumio-design-system";

const Organization = () => {
  return (
    <div className="rounded-xl bg-white gap-7 flex flex-col p-8 border border-gray-200 w-full">
      <div className="flex justify-between items-center gap-6 w-full">
        <div className="w-1/2">
          <Input
            type="text"
            label="Organization Name"
            placeholder="Enter organization name"
            lableClassname="font-medium"
            className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
          />
        </div>
        <div className="w-1/2">
          <Input
            type="text"
            label="Organization Slug"
            placeholder="Enter organization slug"
            lableClassname="font-medium"
            className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
          />
        </div>
      </div>
      <Input
        type="text"
        label="Tagline"
        placeholder="Enter your organization's tagline"
        lableClassname="font-medium"
        className="w-full h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
      />
      <InputFile
        placeholder="No file chosen"
        label="Logo"
        className="focus:border-[#4294D1] focus:border-2 placeholder:text-sm"
        labelStyle="hover:bg-[#00B2FF] text-sm"
      />

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium pb-2">Color Theme</label>
        <div className="w-20 px-1 border rounded-md ">
          <input type="color" name="" id="" className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default Organization;
