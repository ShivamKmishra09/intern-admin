import React from "react";
import { Search, Plus } from "react-feather";
import { Input } from "@/components/ui/input";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { SearchBarProps } from "@/constraints/types/role-types";

export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  onAddClick,
}) => {
  return (
    <div className="flex items-center mb-4 gap-4">
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <Input
          placeholder="Search roles..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <PrimaryButton onClick={onAddClick}>
        <Plus size={16} />
        <span className="hidden sm:inline">Add Role</span>
      </PrimaryButton>
    </div>
  );
};
