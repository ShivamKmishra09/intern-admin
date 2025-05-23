import React from "react";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";

// Search Bar Component
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  onAddClick,
}) => {
  return (
    <div className="flex items-center mb-4 gap-x-4">
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <Input
          placeholder="Search tenants..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <PermissionWrapper allowedPermissions={["users.create"]}>
        <PrimaryButton onClick={onAddClick}>
          <Plus size={16} />
          <span className="hidden sm:inline">Add Tenant</span>
        </PrimaryButton>
      </PermissionWrapper>
    </div>
  );
};

export default SearchBar;
