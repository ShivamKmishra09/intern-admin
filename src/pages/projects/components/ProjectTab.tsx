import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import ProjectList from "./ProjectList";

// Project Tabs Component
const ProjectTabs: React.FC<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
  statusCounts: {
    all: number;
    active: number;
    recent: number;
  };
  isLoading: boolean;
  debouncedSearch: string;
  statusFilter: string;
  orgSlugId: string; // Add this
  updatedAtSort: boolean;
  applyFilter: boolean;
  setApplyFilter: (apply: boolean) => void;
}> = ({
  activeTab,
  setActiveTab,
  statusCounts,
  debouncedSearch,
  statusFilter,
  orgSlugId,
  updatedAtSort,
  applyFilter,
  setApplyFilter,
}) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="mb-6">
        <TabsTrigger value="all" className="relative">
          All Projects
          <Badge className="ml-2 bg-gray-200 text-gray-700">
            {statusCounts.all}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="active" className="relative">
          Active
          <Badge className="ml-2 bg-primary-light text-primary-dark">
            {statusCounts.active}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="recent" className="relative">
          Recent
          <Badge className="ml-2 bg-green-100 text-green-700">
            {statusCounts.recent}
          </Badge>
        </TabsTrigger>
        {/* <TabsTrigger value="favorites" className="relative">
          Favorites
          <Badge className="ml-2 bg-amber-100 text-amber-700">
            {statusCounts.favorites}
          </Badge>
        </TabsTrigger> */}
      </TabsList>

      <TabsContent value="all">
        <ProjectList
          searchQuery={debouncedSearch}
          statusFilter={statusFilter}
          orgSlugId={orgSlugId}
          updatedAtSort={updatedAtSort}
          applyFilter={applyFilter}
          setApplyFilter={setApplyFilter}
        />
      </TabsContent>

      <TabsContent value="active">
        <ProjectList
          searchQuery={debouncedSearch}
          statusFilter="ACTIVE"
          orgSlugId={orgSlugId}
          updatedAtSort={updatedAtSort}
          applyFilter={applyFilter}
          setApplyFilter={setApplyFilter}
        />
      </TabsContent>

      <TabsContent value="recent">
        <ProjectList
          searchQuery={debouncedSearch}
          statusFilter={statusFilter}
          orgSlugId={orgSlugId}
          updatedAtSort={true}
          applyFilter={applyFilter}
          setApplyFilter={setApplyFilter}
        />
      </TabsContent>

      {/* <TabsContent value="favorites">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <GenericSpinner size="lg" />
          </div>
        ) : (
          <ProjectList
            searchQuery={debouncedSearch}
            statusFilter={statusFilter}
            onlyFavorites={true}
          />
        )}
      </TabsContent> */}
    </Tabs>
  );
};

export default ProjectTabs;
