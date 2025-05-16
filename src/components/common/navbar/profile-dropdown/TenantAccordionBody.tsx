import { useEffect, useState } from "react";
import { useCoreStore } from "@/stores/core-store";
import { TenantDetails } from "@/constraints/types/core-types";
import { Input } from "@/components/ui/input";
import { Search, Check, Shield } from "react-feather";
import GenericAvatar from "../../avatars/GenericAvatar";
import { getTextByRoles } from "@/utils/core-utils";
import { useRoleStore } from "@/stores/roles-store";
import { Roles } from "@/constraints/types/core-types";

/**
 * Renders a tenant item in the dropdown list
 */
const TenantItem = ({
  tenant,
  isSelected,
  onClick,
}: {
  tenant: TenantDetails;
  isSelected: boolean;
  onClick: () => void;
}) => {
  return (
    <div
      className={`flex items-center justify-between p-2 rounded-md mb-1 ${
        isSelected ? "bg-primary-light" : "hover:bg-gray-100 cursor-pointer"
      }`}
      onClick={onClick}
    >
      <div className="flex items-center gap-x-3">
        {/* <GenericAvatar name={tenant.name} imageUri={tenant.logo} size="sm" /> */}
        <GenericAvatar name={tenant.companyName} size="sm" />

        <div className="flex flex-col">
          <span className="text-sm font-medium text-grey-800">
            {tenant.companyName}
          </span>
          <span className="text-xs text-grey-muted">{"Organization"}</span>
        </div>
      </div>
      {isSelected ? (
        <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full flex items-center">
          <Check size={12} className="mr-1" />
          Selected
        </span>
      ) : (
        <span className="text-xs bg-gray-200 text-grey px-2 py-0.5 rounded-full">
          Select
        </span>
      )}
    </div>
  );
};

/**
 * Renders the global admin option in the dropdown
 */
const GlobalAdminOption = ({
  isSelected,
  onClick,
  availableRoles,
  userRoleIds,
}: {
  isSelected: boolean;
  onClick: () => void;
  availableRoles: Roles[];
  userRoleIds: string[];
}) => {
  return (
    <div className="mb-2 border-b border-grey-border">
      <div
        className={`flex items-center justify-between p-2 rounded-md mb-2 ${
          isSelected ? "bg-primary-light" : "hover:bg-gray-100 cursor-pointer"
        }`}
        onClick={onClick}
      >
        <div className="flex items-center gap-x-3">
          <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-grey-800">
              {getTextByRoles(userRoleIds, availableRoles)}
            </span>
            <span className="text-xs text-grey-muted">Role</span>
          </div>
        </div>
        {isSelected ? (
          <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full flex items-center">
            <Check size={12} className="mr-1" />
            Selected
          </span>
        ) : (
          <span className="text-xs bg-gray-200 text-grey px-2 py-0.5 rounded-full">
            Select
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Renders the search input for filtering tenants
 */
const SearchInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  return (
    <div className="relative mb-3">
      <Search
        size={16}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 text-grey-muted"
      />
      <Input
        placeholder="Search tenants..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-8 text-sm py-1 h-9 border-grey-border"
      />
    </div>
  );
};

/**
 * Renders the tenant list content based on loading state and search results
 */
const TenantListContent = ({
  isLoading,
  tenants,
  currentTenantIndex,
  allTenants,
  onTenantSelect,
}: {
  isLoading: boolean;
  tenants: TenantDetails[];
  currentTenantIndex: number | null;
  allTenants: TenantDetails[];
  onTenantSelect: (index: number) => void;
}) => {
  if (isLoading) {
    return (
      <div className="text-center py-3 text-grey-muted text-sm">
        Loading tenants...
      </div>
    );
  }

  if (tenants.length === 0) {
    return (
      <div className="text-center py-3 text-grey-muted text-sm">
        No tenants found
      </div>
    );
  }

  return (
    <>
      {tenants.map((tenant: TenantDetails) => {
        // Find the index of this tenant in the full list
        const indexInFullList = allTenants.findIndex(
          (t) => t.orgSlugId === tenant.orgSlugId
        );
        const isSelected = currentTenantIndex === indexInFullList;

        return (
          <TenantItem
            key={tenant.orgSlugId}
            tenant={tenant}
            isSelected={isSelected}
            onClick={() => onTenantSelect(indexInFullList)}
          />
        );
      })}
    </>
  );
};

/**
 * TenantAccordionBody component that displays a list of tenants with search functionality
 * Allows users to select a tenant from the dropdown
 *
 * @returns {JSX.Element} The rendered TenantAccordionBody component
 */
export default function TenantAccordionBody() {
  const tenants = useCoreStore((state) => state.tenants);
  const isTenantsLoading = useCoreStore((state) => state.isTenantsLoading);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const selectTenant = useCoreStore((state) => state.selectTenant);
  const populateTenants = useCoreStore((state) => state.populateTenants);
  const availableRoles = useRoleStore((state) => state.roles);
  const userDetails = useCoreStore((state) => state.userDetails);
  const [searchQuery, setSearchQuery] = useState("");
  const populateRoles = useRoleStore((state) => state.populateRoles);

  // Filter tenants based on search query
  const filteredTenants = tenants.filter((tenant) =>
    tenant.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle tenant selection
  const handleTenantSelect = (tenantIndex: number) => {
    if (currentTenantIndex === tenantIndex) return;
    selectTenant(tenantIndex);
  };

  // Handle global admin selection
  const handleGlobalAdminSelect = () => {
    if (currentTenantIndex === null) return;
    selectTenant(null);
  };

  useEffect(() => {
    populateTenants();
  }, []);

  if (!availableRoles.length) {
    populateRoles();
  }
  return (
    <div className="py-2 px-4">
      <SearchInput value={searchQuery} onChange={setSearchQuery} />

      <div className="max-h-60 overflow-y-auto">
        <GlobalAdminOption
          isSelected={currentTenantIndex === null}
          onClick={handleGlobalAdminSelect}
          availableRoles={availableRoles}
          userRoleIds={userDetails.roles}
        />

        <TenantListContent
          isLoading={isTenantsLoading}
          tenants={filteredTenants}
          currentTenantIndex={currentTenantIndex}
          allTenants={tenants}
          onTenantSelect={handleTenantSelect}
        />
      </div>
    </div>
  );
}
