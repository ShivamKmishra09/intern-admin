import React, { useState, useEffect, useCallback } from "react";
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
import { getTenantUsersService } from "@/services/user-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import TenantUserCard, { TenantUser } from "./components/TenantUserCard";
import TenantFilterSortBar from "./components/TenantFilterSortBar";
import PaginationControls from "./components/PaginationControls";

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

interface PaginationMetadata {
  current_page: number;
  page_size: number;
  total_records: number;
  has_next_page: boolean;
}

function TenantUsers() {
  const [users, setUsers] = useState<TenantUser[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedAccountStatus, setSelectedAccountStatus] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [paginationMetadata, setPaginationMetadata] =
    useState<PaginationMetadata>({
      current_page: 1,
      page_size: 10,
      total_records: 0,
      has_next_page: false,
    });

  const populateTenants = useCoreStore((state) => state.populateTenants);

  const fetchUsers = useCallback(
    async (page: number = 1) => {
      setIsLoading(true);
      try {
        const response = await getTenantUsersService(
          page,
          paginationMetadata.page_size,
          searchTerm || undefined,
          selectedRoles.length > 0 ? selectedRoles : undefined,
          selectedAccountStatus || undefined,
          sortBy || undefined
        );
        if (response && response.data) {
          const { metadata, data } = response.data.data;
          const formattedUsers = data.map((user: any) => ({
            ...user,
            id: user._id || user.id,
          }));
          setUsers(formattedUsers);
          setPaginationMetadata(metadata);
        }
      } catch (error) {
        console.error("Error fetching tenant users:", error);
        showToastMessage(ToastType.ERROR, "Failed to fetch tenant users");
      } finally {
        setIsLoading(false);
      }
    },
    [
      searchTerm,
      selectedRoles,
      selectedAccountStatus,
      sortBy,
      paginationMetadata.page_size,
    ]
  );

  useEffect(() => {
    populateTenants();
    fetchUsers();
  }, [populateTenants, fetchUsers]);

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

  const handlePageChange = (page: number) => {
    setPaginationMetadata((prev) => ({ ...prev, current_page: page }));
    fetchUsers(page);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPaginationMetadata((prev) => ({ ...prev, current_page: 1 }));
      fetchUsers(1);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedRoles, selectedAccountStatus, sortBy, fetchUsers]);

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
                    {paginationMetadata.total_records > 0 && (
                      <span className="text-sm font-normal text-gray-500">
                        ({paginationMetadata.total_records})
                      </span>
                    )}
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
                {isLoading ? (
                  <div className="text-center py-8 text-gray-500">
                    Loading users...
                  </div>
                ) : (
                  <>
                    {users.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {users.map((user) => (
                          <TenantUserCard
                            key={user.id}
                            user={user}
                            formatDate={formatDate}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <p className="text-muted-foreground">
                          No users found matching your search criteria
                        </p>
                      </div>
                    )}

                    {/* Pagination Controls */}
                    <PaginationControls
                      currentPage={paginationMetadata.current_page}
                      totalRecords={paginationMetadata.total_records}
                      pageSize={paginationMetadata.page_size}
                      hasNextPage={paginationMetadata.has_next_page}
                      onPageChange={handlePageChange}
                      isLoading={isLoading}
                    />
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

export default TenantUsers;
