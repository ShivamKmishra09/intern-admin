import React, { useCallback } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
// import GenericSpinner from "@/components/common/spinners/GenericSpinner";
import ProjectCard from "./ProjectsCard";
import { useProjectStore } from "@/stores/project-store";
import { Projects } from "@/constraints/types/project-types";

const ProjectList: React.FC<{
  searchQuery: string;
  statusFilter: string;
  orgSlugId: string;
  updatedAtSort: boolean;
  applyFilter: boolean;
  setApplyFilter: (apply: boolean) => void;
}> = ({
  searchQuery,
  statusFilter,
  orgSlugId,
  updatedAtSort,
  applyFilter,
  setApplyFilter,
}) => {
  const populateProjectList = useProjectStore(
    (state) => state.populateProjectList
  );

  const loadMoreProjects = useCallback(
    async (page: number, pageSize: number) => {
      try {
        const metaData = {
          page,
          pageSize,
          search_query: searchQuery || undefined,
          filterStatus: statusFilter !== "All" ? statusFilter : undefined,
          orgSlugId: orgSlugId || undefined,
          updatedAtSort,
        };

        await populateProjectList({ force: true }, metaData);

        const state = useProjectStore.getState();
        setApplyFilter(false);
        return {
          data: state.projectList || [],
          metadata: state.projectListMetadata || {
            currentPage: page,
            pageSize,
            totalRecords: state.projectList?.length || 0,
            hasNextPage: (state.projectList?.length || 0) >= pageSize,
          },
        };
      } catch (error) {
        console.error("Error loading projects:", error);
        return {
          data: [],
          metadata: {
            currentPage: page,
            pageSize,
            totalRecords: 0,
            hasNextPage: false,
          },
        };
      }
    },
    [searchQuery, statusFilter, orgSlugId, updatedAtSort, populateProjectList]
  );
  return (
    <PaginatedList
      reset={applyFilter}
      renderItem={(project: Projects) => <ProjectCard project={project} />}
      loadMore={loadMoreProjects}
      pageSize={5}
      className="space-y-4 p-2"
    />
  );
};

export default ProjectList;
