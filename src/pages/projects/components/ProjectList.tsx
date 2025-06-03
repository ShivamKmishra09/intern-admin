import React, { useState, useEffect, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import ProjectCard from "./ProjectCard";
import { getProjectListService } from "@/services/project-service";
import ProjectCardLoader from "./ProjectCardLoader";
import { ProjectListItem } from "@/constraints/types/project-types";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
const ProjectList: React.FC<{
  searchQuery: string;
  statusFilter: string;
  // updatedAtSort: boolean;
}> = ({
  searchQuery,
  statusFilter,
  // updatedAtSort,
}) => {
  const [reset, setReset] = useState(false);
  const initialLoad = useRef(true);

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchQuery, statusFilter]);

  const loadMoreProjects = async (page: number, pageSize: number) => {
    try {
      const metaData = {
        page,
        pageSize,
        searchQuery: searchQuery || undefined,
        filterStatus: statusFilter !== "" ? statusFilter : undefined,
        // updatedAtSort,
      };

      const { data, metadata } = await getProjectListService(metaData);
      return {
        data,
        metadata,
      };
    } catch (error) {
      if (reset) {
        setReset(false);
      }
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

  const loader = (
    <div className="flex flex-col gap-2">
      {[...Array(2)].map((_, idx) => (
        <ProjectCardLoader key={idx} />
      ))}
    </div>
  );
  const ErrorState: React.FC<{ error: string }> = ({ error }) => (
    <div className="text-center py-10">
      <p className="text-red-500 mb-4">{error}</p>
      <PrimaryButton onClick={() => window.location.reload()}>
        Retry
      </PrimaryButton>
    </div>
  );
  return (
    <PaginatedList
      reset={reset}
      renderItem={(project: ProjectListItem) => (
        <ProjectCard project={project} />
      )}
      loader={loader}
      loadMore={loadMoreProjects}
      pageSize={5}
      className="p-2"
      emptyComponent={<ErrorState error="No projects found" />}
    />
  );
};

export default ProjectList;
