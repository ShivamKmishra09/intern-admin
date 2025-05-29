import React from "react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowUp, Search } from "react-feather";
import { sortOptions } from "@/static/constants/core-constants";
interface TenantFilterSortBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedRoles: string[];
  setSelectedRoles: (roles: string[]) => void;
  selectedAccountStatus: string;
  setSelectedAccountStatus: (status: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onClearFilters: () => void;
}

const TenantFilterSortBar: React.FC<TenantFilterSortBarProps> = ({
  searchTerm,
  setSearchTerm,
  sortBy,
  setSortBy,
}) => {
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
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="px-5 py-2.5 flex items-center justify-center min-w-16 rounded-md text-sm not-italic font-semibold leading-4.5 text-white cursor-pointer bg-primary-dark hover:shadow-button shadow-primary/50 transition-transform duration-100 ease-in-out transform active:scale-95 transition-shadow duration-200 gap-2">
              <ArrowUp size={16} />
              <span className="hidden sm:inline">
                {sortBy
                  ? sortOptions.find((option) => option.value === sortBy)?.label
                  : "Sort By"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48" align="start">
            <div className="p-2 space-y-1">
              <div
                className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded"
                onClick={() => setSortBy("")}
              >
                Default Sort
              </div>
              {sortOptions.map((option) => (
                <div
                  key={option.value}
                  className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded"
                  onClick={() => setSortBy(option.value)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default TenantFilterSortBar;
