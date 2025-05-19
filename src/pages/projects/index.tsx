import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useCoreStore } from "@/stores/core-store";
import { useProjectStore } from "@/stores/project-store";
import SearchAndFilterBar from "./components/Search&FilterBar";
import ProjectTabs from "./components/ProjectTab";

// Main Projects Page Component
const ProjectsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [orgSlugId, setOrgSlugId] = useState("");
  const [updatedAtSort, setUpdatedAtSort] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [applyFilter, setApplyFilter] = useState(false);

  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  const projectList = useProjectStore((state) => state.projectList);
  const projectListMetadata = useProjectStore(
    (state) => state.projectListMetadata
  );
  // const populateProjectList = useProjectStore(
  //   (state) => state.populateProjectList
  // );
  // const metaData = {
  //   page: 1,
  //   pageSize: 50,
  // };
  // Remove this initial load since PaginatedList will handle it
  // useEffect(() => {
  //   populateProjectList({}, metaData);
  // }, [populateProjectList]);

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
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [populateTenants]);

  const selectedTenant =
    currentTenantIndex !== null ? tenants[currentTenantIndex] : null;

  // Count of projects by status for the status badges
  const statusCounts = useMemo(() => {
    const recentThreshold = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return {
      all: projectListMetadata?.totalRecords || 0,
      active: projectList.filter((p) => p.status === "ACTIVE").length,
      recent: projectList.filter((p) => p.updatedAt > recentThreshold).length,
      // favorites: 0,
    };
  }, [projectList]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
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
          orgSlugId={orgSlugId}
          setOrgSlugId={setOrgSlugId}
          updatedAtSort={updatedAtSort}
          setUpdatedAtSort={setUpdatedAtSort}
          setApplyFilter={setApplyFilter}
        />

        <Card className="border-none shadow-none">
          <CardContent className="px-0 py-6">
            <ProjectTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              statusCounts={statusCounts}
              isLoading={isLoading}
              debouncedSearch={debouncedSearch}
              statusFilter={statusFilter}
              orgSlugId={orgSlugId}
              updatedAtSort={updatedAtSort}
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
