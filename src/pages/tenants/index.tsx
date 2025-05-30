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
import {
  createTenantService,
  deleteTenantService,
  updateTenantService,
} from "@/services/user-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import SearchBar from "./components/SearchBar";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import { TenantFormFields } from "@/constraints/types/core-types";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Plus, Database } from "lucide-react";
import GenericContextBanner from "@/components/common/cards/GenericContextBanner";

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

  const handleAddTenant = async (newTenant: TenantFormFields) => {
    try {
      setIsTenantAdding(true);
      await createTenantService({
        name: newTenant.name,
        abbreviation: newTenant.abbreviation,
        orgSlugId: newTenant.orgSlugId,
        deploymentUrl: newTenant.deploymentUrl,
      });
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

  const handleSaveTenant = async (updatedTenant: TenantDetails) => {
    try {
      await updateTenantService({
        tenantId: updatedTenant.id,
        name: updatedTenant.name,
        deploymentUrl: updatedTenant.deploymentUrl,
      });
      setIsEditModalOpen(false);
      populateTenants({ force: true });
      showToastMessage(ToastType.SUCCESS, "Tenant updated successfully");
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to update tenant");
    }
    setSelectedTenant(null);
  };

  const handleDeleteTenant = (tenant: TenantDetails) => {
    setSelectedTenant(tenant);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async (tenantId: string) => {
    try {
      await deleteTenantService(tenantId);
      setIsDeleteModalOpen(false);
      populateTenants({ force: true });
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to delete tenant");
    }

    setSelectedTenant(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Context Banner */}
          <GenericContextBanner
            icon={<Database size={16} />}
            title="Tenant Management"
            description="Manage all tenants across the platform"
          />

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
                <div className="flex items-center mb-4 gap-x-4">
                  <div className="flex-1 mt-4">
                    <SearchBar
                      searchTerm={searchTerm}
                      setSearchTerm={setSearchTerm}
                    />
                  </div>
                  <PermissionWrapper allowedPermissions={["users.create"]}>
                    <PrimaryButton onClick={() => setIsAddModalOpen(true)}>
                      <Plus size={16} />
                      <span className="hidden sm:inline">Add Tenant</span>
                    </PrimaryButton>
                  </PermissionWrapper>
                </div>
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
                      key={tenant.id}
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
