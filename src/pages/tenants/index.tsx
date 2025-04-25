import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Database } from "lucide-react";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ToastType, UserRole } from "@/constraints/enums/core-enums";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import { TooltipProvider } from "@/components/ui/tooltip";
import { showToastMessage } from "@/utils/core-utils";
import AddTenantModal from "@/components/common/modals/tenant/AddTenantModal";
import EditTenantModal from "@/components/common/modals/tenant/EditTenantModal";
import DeleteTenantModal from "@/components/common/modals/tenant/DeleteTenantModal";
import TenantCard from "@/pages/tenants/components/TenantCard";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";

// Mock tenant data - would be replaced with actual API calls
const mockTenants = [
  {
    id: "tenant-001-abc",
    name: "Acme Corporation",
    mongoUri: "mongodb+srv://acme:password@cluster0.mongodb.net/acme",
    createdAt: "2023-09-10T08:30:00Z",
  },
  {
    id: "tenant-002-xyz",
    name: "TechSolutions Inc",
    mongoUri: "mongodb+srv://techsol:password@cluster0.mongodb.net/techsol",
    createdAt: "2023-09-15T10:45:00Z",
  },
  {
    id: "tenant-003-def",
    name: "Global Enterprises",
    mongoUri: "mongodb+srv://global:password@cluster0.mongodb.net/global",
    createdAt: "2023-09-20T14:20:00Z",
  },
];

// Tenant type definition
type Tenant = (typeof mockTenants)[0];

// Context Banner Component
const ContextBanner: React.FC = () => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card">
      <div className="flex items-center">
        <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
          <Database size={16} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Tenant Management</h2>
          <p className="text-sm text-gray-500">
            Manage all tenants across the platform
          </p>
        </div>
      </div>
    </div>
  );
};

// Search Bar Component
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  onAddClick,
}) => {
  return (
    <div className="flex items-center mb-4 gap-x-4">
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <Input
          placeholder="Search tenants..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <PermissionWrapper allowedPermissions={["users.create"]}>
        <PrimaryButton onClick={onAddClick}>
          <Plus size={16} />
          <span className="hidden sm:inline">Add User</span>
        </PrimaryButton>
      </PermissionWrapper>
    </div>
  );
};

// Main Tenants Page Component
const TenantsPage: React.FC = () => {
  const [tenants, setTenants] = useState(mockTenants);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real application, you would fetch tenants here
    // Simulate loading
    const loadData = async () => {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Set loading to false when data is loaded
        setIsLoading(false);
      } catch (error) {
        console.error("Error loading tenants:", error);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTenant = (newTenant: Omit<Tenant, "id" | "createdAt">) => {
    const tenant: Tenant = {
      id: `tenant-${Math.floor(Math.random() * 1000)}-${Math.random().toString(36).substring(2, 5)}`,
      createdAt: new Date().toISOString(),
      ...newTenant,
    };
    setTenants([...tenants, tenant]);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setIsEditModalOpen(true);
  };

  const handleSaveTenant = (updatedTenant: Tenant) => {
    setTenants(
      tenants.map((t) => (t.id === updatedTenant.id ? updatedTenant : t))
    );
  };

  const handleDeleteTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = (tenantId: string) => {
    setTenants(tenants.filter((t) => t.id !== tenantId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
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
                  <div className="text-center py-8 text-gray-500">
                    Loading tenants...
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
