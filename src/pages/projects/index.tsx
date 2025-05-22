import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useCoreStore } from "@/stores/core-store";
import SearchAndFilterBar from "./components/SearchAndFilterBar";
import ProjectList from "./components/ProjectList";

// Main Projects Page Component
const ProjectsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  // const [updatedAtSort, setUpdatedAtSort] = useState(false);
  const [applyFilter, setApplyFilter] = useState(false);

  const tenants = useCoreStore((state) => state.tenants);
  const userDetails = useCoreStore((state) => state.userDetails);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    populateTenants();
    // Simulate initial loading
    const timer = setTimeout(() => {
      // setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [populateTenants]);

  const selectedTenant =
    tenants.length > 0 && userDetails.selectedTenantId
      ? tenants.find((tenant) => tenant.id === userDetails.selectedTenantId) ||
        null
      : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600">
              {selectedTenant
                ? `Manage projects for ${selectedTenant.name}`
                : "Manage all projects across tenants"}
            </p>
          </div>
        </div>

        <SearchAndFilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          // updatedAtSort={updatedAtSort}
          // setUpdatedAtSort={setUpdatedAtSort}
          setApplyFilter={setApplyFilter}
        />

        <Card className="border-none shadow-none">
          <CardContent className="px-0 py-0">
            {/* <ProjectTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              // statusCounts={statusCounts}
              isLoading={isLoading}
              debouncedSearch={debouncedSearch}
              statusFilter={statusFilter}
              orgSlugId={orgSlugId}
              updatedAtSort={updatedAtSort}
              applyFilter={applyFilter}
              setApplyFilter={setApplyFilter}
            /> */}
            <ProjectList
              searchQuery={debouncedSearch}
              statusFilter={statusFilter}
              // updatedAtSort={updatedAtSort}
              applyFilter={applyFilter}
              setApplyFilter={setApplyFilter}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProjectsPage;
