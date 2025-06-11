import React from "react";
import { Input } from "@/components/ui/input";
import { Search } from "react-feather";
import SortButton, { SortField } from "@/components/common/buttons/SortButton";
import {
  SortFields,
  SortOrder,
  SortOrder as CoreSortOrder,
} from "@/constraints/enums/core-enums";

const INVITATION_SORT_OPTIONS = [
  { field: SortFields.DEFAULT, label: "Default Sort" },
  { field: SortFields.LAST_ACTIVE, label: "Last Active" },
  { field: SortFields.EMAIL, label: "Email" },
];

interface InvitationsFilterSortBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

const InvitationsFilterSortBar: React.FC<InvitationsFilterSortBarProps> = ({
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
    setSortBy(field === SortFields.DEFAULT ? "created_at" : field);
  };

  return (
    <div className="flex flex-row items-center gap-4">
      <div className="grow flex items-center">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <Input
            placeholder="Search invitations..."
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
          options={INVITATION_SORT_OPTIONS}
        />
      </div>
    </div>
  );
};

export default InvitationsFilterSortBar;
