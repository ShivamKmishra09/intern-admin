import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AddTenantModal from "@/components/common/modals/tenant/AddTenantModal";
import EditTenantModal from "@/components/common/modals/tenant/EditTenantModal";
import DeleteTenantModal from "@/components/common/modals/tenant/DeleteTenantModal";
import TenantCard from "@/pages/tenants/components/TenantCard";
import { useCoreStore } from "@/stores/core-store";
import { TenantDetails } from "@/constraints/types/core-types";
import { createTenantService } from "@/services/user-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import SearchBar from "./components/SearchBar";
import ContextBanner from "./components/ContextBanner";
import { BoxSkeleton } from "@trumio/trumio-design-system";

// Main Tenants Page Component
const TenantsPage: React.FC = () => {
  // const [tenants, setTenants] = useState(mockTenants);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<TenantDetails | null>(
    null
  );
  const isLoading = useCoreStore((state) => state.isTenantsLoading);
  const [isTenantAdding, setIsTenantAdding] = useState(false);

  const tenants = useCoreStore((state) => state.tenants);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.orgSlugId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTenant = async (newTenant: {
    name: string;
    orgSlugId: string;
    abbreviation: string;
    deploymentUrl: string;
  }) => {
    try {
      setIsTenantAdding(true);
      await createTenantService(
        newTenant.name,
        newTenant.abbreviation,
        newTenant.orgSlugId,
        newTenant.deploymentUrl
      );
      populateTenants({ force: true });
      showToastMessage(ToastType.SUCCESS, "Tenant added successfully");
    } catch (error) {
      console.error("Failed to add tenant:", error);
    } finally {
      setIsTenantAdding(false);
    }
  };
  const handleEditTenant = (tenant: TenantDetails) => {
    setSelectedTenant(tenant);
    setIsEditModalOpen(true);
  };

  const handleSaveTenant = (updatedTenant: TenantDetails) => {
    // setTenants(
    //   tenants.map((t) => (t.id === updatedTenant.id ? updatedTenant : t))
    // );
    console.log(`Tenant with ID ${updatedTenant.orgSlugId} updated`);
  };

  const handleDeleteTenant = (tenant: TenantDetails) => {
    setSelectedTenant(tenant);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = (tenantId: string) => {
    // setTenants(tenants.filter((t) => t.id !== tenantId));
    console.log(`Tenant with ID ${tenantId} deleted`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Context Banner */}
          <ContextBanner />

          {/* Tenants Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Tenants</CardTitle>
              </div>
              <CardDescription>
                Manage all tenants and their database connections
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and Add - Only show when not loading */}
              {!isLoading && (
                <SearchBar
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  onAddClick={() => setIsAddModalOpen(true)}
                />
              )}

              {/* Tenants List */}
              <div className="space-y-4">
                {isLoading ? (
                  <div>
                    {[...Array(3)].map((_, idx) => (
                      <BoxSkeleton
                        key={idx}
                        className="h-24 rounded-lg mb-4 w-full"
                      />
                    ))}
                  </div>
                ) : filteredTenants.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No tenants found
                  </div>
                ) : (
                  filteredTenants.map((tenant) => (
                    <TenantCard
                      key={tenant.orgSlugId}
                      tenant={tenant}
                      onEdit={handleEditTenant}
                      onDelete={handleDeleteTenant}
                    />
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Add Tenant Modal */}
      <AddTenantModal
        isOpen={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onAdd={handleAddTenant}
        isAdding={isTenantAdding}
      />

      {/* Edit Tenant Modal */}
      <EditTenantModal
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        tenant={selectedTenant}
        onSave={handleSaveTenant}
      />

      {/* Delete Tenant Modal */}
      <DeleteTenantModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        tenant={selectedTenant}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TenantsPage;
