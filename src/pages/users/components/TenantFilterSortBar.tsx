import React from "react";
import { Input } from "@/components/ui/input";
import { Search } from "react-feather";
import SortButton, {
  SortField,
  SortOrder,
} from "@/components/common/buttons/SortButton";
import {
  SortFields,
  SortOrder as CoreSortOrder,
} from "@/constraints/enums/core-enums";
import { USER_SORT_OPTIONS } from "@/static/constants/core-constants";

interface TenantFilterSortBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedRoles: string[];
  setSelectedRoles: (roles: string[]) => void;
  selectedAccountStatus: string;
  setSelectedAccountStatus: (status: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

const TenantFilterSortBar: React.FC<TenantFilterSortBarProps> = ({
  searchTerm,
  setSearchTerm,
  sortBy,
  setSortBy,
}) => {
  const getCurrentSortState = () => ({
    field: (sortBy || SortFields.DEFAULT) as SortField,
    order: CoreSortOrder.DESC as SortOrder,
  });

  const handleSort = (field: SortField) => {
    setSortBy(field === SortFields.DEFAULT ? "" : field);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <Input
            placeholder="Search users by email..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <SortButton
          currentField={getCurrentSortState().field}
          currentOrder={getCurrentSortState().order}
          onSort={handleSort}
          options={USER_SORT_OPTIONS}
          className="min-w-[200px]"
        />
      </div>
    </div>
  );
};

export default TenantFilterSortBar;
