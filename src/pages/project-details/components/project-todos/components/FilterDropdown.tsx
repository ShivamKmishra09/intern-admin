import React from "react";
// import { Filter, ChevronDown } from "lucide-react";
import { Dropdown } from "@trumio/trumio-design-system";

// Filter dropdown component
const FilterDropdown = ({
  label,
  // currentValue,
  options,
  onChange,
}: {
  label: string;
  currentValue: string;
  options: { value: string; label: string; badge?: React.ReactNode }[];
  onChange: (value: string) => void;
}) => {
  return (
    <Dropdown
      label={label}
      options={options}
      onChange={(selected) => {
        if (Array.isArray(selected)) {
          onChange(selected[0]?.value || "");
        } else {
          onChange(selected?.value || "");
        }
      }}
      placeholder={`Filter by ${label.toLowerCase()}`}
      className="w-48"
    />
  );
};

export default FilterDropdown;
