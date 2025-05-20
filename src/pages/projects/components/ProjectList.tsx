import React from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
// import GenericSpinner from "@/components/common/spinners/GenericSpinner";
import ProjectCard from "./ProjectCard";
import { getProjectListService } from "@/services/project-service";
import { ProjectListItem } from "@/constraints/types/project-types";

const ProjectList: React.FC<{
  searchQuery: string;
  statusFilter: string;
  // updatedAtSort: boolean;
  applyFilter: boolean;
  setApplyFilter: (apply: boolean) => void;
}> = ({
  searchQuery,
  statusFilter,
  // updatedAtSort,
  applyFilter,
  setApplyFilter,
}) => {
  const loadMoreProjects = async (page: number, pageSize: number) => {
    try {
      const metaData = {
        page,
        pageSize,
        search_query: searchQuery || undefined,
        filterStatus: statusFilter !== "All" ? statusFilter : undefined,
        // updatedAtSort,
      };

      const { data, metadata } = await getProjectListService(metaData);
      setApplyFilter(false);
      return {
        data,
        metadata,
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
  };
  return (
    <PaginatedList
      reset={applyFilter}
      renderItem={(project: ProjectListItem) => (
        <ProjectCard project={project} />
      )}
      loadMore={loadMoreProjects}
      pageSize={5}
      className="p-2"
    />
  );
};

export default ProjectList;
