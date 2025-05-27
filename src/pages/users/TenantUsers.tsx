import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserPlus } from "lucide-react";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import TenantUserList from "./components/TenantUserList";
// import { TenantUser } from "@/constraints/types/user-types";
// import { showToastMessage } from "@/utils/core-utils";
// import { ToastType } from "@/constraints/enums/core-enums";
import TenantFilterSortBar from "./components/TenantFilterSortBar";

// Context Banner Component
interface ContextBannerProps {
  selectedTenant: any;
}

const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card">
      <div className="flex items-center">
        {!selectedTenant ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            <UserPlus size={16} />
          </div>
        ) : (
          <div className="mr-3">
            <GenericAvatar
              imageUri={selectedTenant?.logo}
              name={selectedTenant?.name}
              size="lg"
            />
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold">
            {!selectedTenant
              ? "Tenant User Management"
              : `${selectedTenant?.name} Users`}
          </h2>
          <p className="text-sm text-gray-500">
            {!selectedTenant
              ? "Managing tenant users"
              : `Managing users for ${selectedTenant.name}`}
          </p>
        </div>
      </div>
    </div>
  );
};

function TenantUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedAccountStatus, setSelectedAccountStatus] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [applyFilter, setApplyFilter] = useState(false);

  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  useEffect(() => {
    setApplyFilter(true);
  }, [searchTerm, selectedRoles, selectedAccountStatus, sortBy]);

  const userDetails = useCoreStore((state) => state.userDetails);
  const selectedTenant = userDetails.selectedTenant;

  const formatDate = (timestamp: number) => {
    return formatEpochToHumanReadable(timestamp);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedRoles([]);
    setSelectedAccountStatus("");
    setSortBy("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Context Banner */}
          <ContextBanner selectedTenant={selectedTenant} />

          {/* Users Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Tenant Users
                  </CardTitle>
                </div>
              </div>
              <CardDescription>
                {selectedTenant
                  ? `Manage users for ${selectedTenant?.name}`
                  : "Manage tenant users"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search, Filter and Sort */}
              <TenantFilterSortBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedRoles={selectedRoles}
                setSelectedRoles={setSelectedRoles}
                selectedAccountStatus={selectedAccountStatus}
                setSelectedAccountStatus={setSelectedAccountStatus}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onClearFilters={handleClearFilters}
              />

              {/* Users List */}
              <div className="block mt-6">
                <TenantUserList
                  searchTerm={searchTerm}
                  selectedRoles={selectedRoles}
                  selectedAccountStatus={selectedAccountStatus}
                  sortBy={sortBy}
                  applyFilter={applyFilter}
                  setApplyFilter={setApplyFilter}
                  formatDate={formatDate}
                />
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

export default TenantUsers;
