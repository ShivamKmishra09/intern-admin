import { useEffect, useState } from "react";
import { useCoreStore } from "@/stores/core-store";
import { TenantDetails } from "@/constraints/types/core-types";
import { Input } from "@/components/ui/input";
import { Search, Check, Shield } from "react-feather";
import GenericAvatar from "../../avatars/GenericAvatar";
import { getUserRoleDisplayName } from "@/utils/core-utils";
import { useRoleStore } from "@/stores/roles-store";
import { BoxSkeleton } from "@trumio/trumio-design-system";

/**
 * Renders a tenant item in the dropdown list
 */
const TenantItem = ({
  tenant,
  isSelected,
  onClick,
  isLoading,
}: {
  tenant: TenantDetails;
  isSelected: boolean;
  isLoading: boolean;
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
        <GenericAvatar
          name={tenant.name}
          imageUri={tenant.logo}
          size="sm"
          isAdmin={true}
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-grey-800">
            {tenant.name}
          </span>
          <span className="text-xs text-grey-muted">{"Organization"}</span>
        </div>
      </div>
      {isLoading ? (
        <span className="text-xs px-2 py-0.5 rounded-full flex items-center bg-gray-200">
          <BoxSkeleton className="h-[20px] w-[48px]" />
        </span>
      ) : isSelected ? (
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
  isLoading,
}: {
  isSelected: boolean;
  onClick: () => void;
  isLoading: boolean;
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
              {getUserRoleDisplayName()}
            </span>
            <span className="text-xs text-grey-muted">Role</span>
          </div>
        </div>
        {isLoading ? (
          <span className="text-xs px-2 py-0.5 rounded-full flex items-center bg-gray-200">
            <BoxSkeleton className="h-[20px] w-[48px]" />
          </span>
        ) : isSelected ? (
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
  // allTenants,
  isSelectingTenant,
  onTenantSelect,
}: {
  isLoading: boolean;
  tenants: TenantDetails[];
  isSelectingTenant: boolean;
  // allTenants: TenantDetails[];
  onTenantSelect: (id: string) => void;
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
  const userDetails = useCoreStore((state) => state.userDetails);
  const selectedTenantId = userDetails?.selectedTenant?.id ?? null;
  return (
    <>
      {tenants.map((tenant: TenantDetails) => {
        const isSelected = tenant.id === selectedTenantId;
        return (
          <TenantItem
            key={tenant.orgSlugId}
            tenant={tenant}
            isSelected={isSelected}
            onClick={() => onTenantSelect(tenant.id)}
            isLoading={isSelectingTenant}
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
  const selectTenant = useCoreStore((state) => state.selectTenant);
  const isSelectingTenant = useCoreStore((state) => state.isSelectingTenant);
  const populateTenants = useCoreStore((state) => state.populateTenants);
  const [searchQuery, setSearchQuery] = useState("");
  const populateRoles = useRoleStore((state) => state.populateRoles);
  const userDetails = useCoreStore((state) => state.userDetails);
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );

  // Filter tenants based on search query
  const filteredTenants = tenants.filter((tenant) =>
    tenant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle tenant selection
  const handleTenantSelect = (tenantId: string) => {
    if (
      userDetails.selectedTenant &&
      userDetails.selectedTenant.id === tenantId
    )
      return;
    if (isSelectingTenant) return;
    selectTenant(tenantId);
  };

  // Handle global admin selection
  const handleGlobalAdminSelect = () => {
    if (userDetails.selectedTenant === null || isSelectingTenant) return;
    selectTenant(null);
  };

  useEffect(() => {
    populateTenants();
    populateRoles();
    populateUserDetails();
  }, [populateTenants, populateRoles, populateUserDetails]);

  return (
    <div className="py-2 px-4">
      <SearchInput value={searchQuery} onChange={setSearchQuery} />

      <div className="max-h-60 overflow-y-auto">
        <GlobalAdminOption
          isSelected={userDetails.selectedTenant === null}
          onClick={handleGlobalAdminSelect}
          isLoading={isSelectingTenant}
        />

        <TenantListContent
          isLoading={isTenantsLoading}
          tenants={filteredTenants}
          // allTenants={tenants}
          onTenantSelect={handleTenantSelect}
          isSelectingTenant={isSelectingTenant}
        />
      </div>
    </div>
  );
}
