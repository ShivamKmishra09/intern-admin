import React from "react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowUp, Search } from "react-feather";
// import SecondaryButton from "@/components/common/buttons/SecondaryButton";
// import {
//   AvailableRoles,
//   UserAccountStatus,
// } from "@/constraints/enums/core-enums";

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
  // selectedRoles,
  // setSelectedRoles,
  // selectedAccountStatus,
  // setSelectedAccountStatus,
  sortBy,
  setSortBy,
  // onClearFilters,
}) => {
  // const [isFilterOpen, setIsFilterOpen] = useState(false);

  // const availableRoles = [
  //   AvailableRoles.ADMIN,
  //   AvailableRoles.USER,
  //   AvailableRoles.SUPER_ADMIN,
  //   AvailableRoles.DEPARTMENT_ADMIN,
  //   AvailableRoles.TALENT,
  //   AvailableRoles.CLIENT,
  //   AvailableRoles.FLEXTERN_TALENT,
  //   AvailableRoles.FLEXTERN_CLIENT,
  // ];

  // const accountStatusOptions = [
  //   { value: UserAccountStatus.ACTIVE, label: "Active" },
  //   { value: UserAccountStatus.INACTIVE, label: "Inactive" },
  //   { value: UserAccountStatus.RESTRICTED, label: "Restricted" },
  //   { value: UserAccountStatus.SIGN_UP, label: "Sign Up" },
  // ];

  const sortOptions = [
    { value: "name", label: "Name/Email" },
    { value: "last_active", label: "Last Active" },
  ];

  // const handleRoleToggle = (role: string) => {
  //   if (selectedRoles.includes(role)) {
  //     setSelectedRoles(selectedRoles.filter((r) => r !== role));
  //   } else {
  //     setSelectedRoles([...selectedRoles, role]);
  //   }
  // };

  // const hasActiveFilters =
  //   selectedRoles.length > 0 || selectedAccountStatus || sortBy;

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
        {/* Temporarily commenting out filter functionality */}
        {/*
        <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DropdownMenuTrigger asChild>
            <button className="px-5 py-2.5 flex items-center justify-center min-w-16 rounded-md text-sm not-italic font-semibold leading-4.5 outline cursor-pointer outline-primary text-primary hover:bg-primary-light/80 transition-transform duration-100 ease-in-out transform active:scale-95 transition-colors duration-200 gap-2">
              <Filter size={16} />
              <span className="hidden sm:inline">Filter</span>
              {(selectedRoles.length > 0 || selectedAccountStatus) && (
                <Badge
                  variant="secondary"
                  className="ml-1 h-5 w-5 p-0 flex items-center justify-center"
                >
                  {selectedRoles.length + (selectedAccountStatus ? 1 : 0)}
                </Badge>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80" align="start">
            <div className="p-4 space-y-4">
              <div>
                <h4 className="font-medium mb-2">Filter by Role</h4>
                <div className="flex flex-wrap gap-2">
                  {availableRoles.map((role) => (
                    <Badge
                      key={role}
                      variant={
                        selectedRoles.includes(role) ? "default" : "outline"
                      }
                      className="cursor-pointer"
                      onClick={() => handleRoleToggle(role)}
                    >
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Filter by Account Status</h4>
                <Select
                  value={selectedAccountStatus || undefined}
                  onValueChange={(value) =>
                    setSelectedAccountStatus(value || "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {accountStatusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
        */}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="px-5 py-2.5 flex items-center justify-center min-w-16 rounded-md text-sm not-italic font-semibold leading-4.5 text-white cursor-pointer bg-primary-dark hover:shadow-button shadow-primary/50 transition-transform duration-100 ease-in-out transform active:scale-95 transition-shadow duration-200 gap-2">
              <ArrowUp size={16} />
              <span className="hidden sm:inline">
                {sortBy
                  ? sortOptions.find((s) => s.value === sortBy)?.label
                  : "Sort"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48" align="start">
            <div className="p-2 space-y-1">
              <div
                className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded"
                onClick={() => {
                  setSortBy("");
                }}
              >
                Default Sort
              </div>
              {sortOptions.map((option) => (
                <div
                  key={option.value}
                  className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded"
                  onClick={() => {
                    setSortBy(option.value);
                  }}
                >
                  {option.label}
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Temporarily commenting out clear filters button */}
        {/*
        {hasActiveFilters && (
          <SecondaryButton
            onClick={onClearFilters}
            className="flex items-center gap-1"
          >
            <X size={14} />
            <span className="hidden sm:inline">Clear</span>
          </SecondaryButton>
        )}
        */}
      </div>

      {/* Temporarily commenting out active filters display */}
      {/*
      {(selectedRoles.length > 0 || selectedAccountStatus || sortBy) && (
        <div className="flex items-center gap-2">
          {selectedRoles.map((role) => (
            <Badge
              key={role}
              variant="secondary"
              className="flex items-center gap-1"
            >
              {role}
              <X
                size={12}
                className="cursor-pointer hover:text-red-500"
                onClick={() => handleRoleToggle(role)}
              />
            </Badge>
          ))}
          {selectedAccountStatus && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Status:{" "}
              {
                accountStatusOptions.find(
                  (s) => s.value === selectedAccountStatus
                )?.label
              }
              <X
                size={12}
                className="cursor-pointer hover:text-red-500"
                onClick={() => setSelectedAccountStatus("")}
              />
            </Badge>
          )}
          {sortBy && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Sort: {sortOptions.find((s) => s.value === sortBy)?.label}
              <X
                size={12}
                className="cursor-pointer hover:text-red-500"
                onClick={() => setSortBy("")}
              />
            </Badge>
          )}
        </div>
      )}
      */}
    </div>
  );
};

export default TenantFilterSortBar;
