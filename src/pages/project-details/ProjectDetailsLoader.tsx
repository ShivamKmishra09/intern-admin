import { Skeleton } from "@trumio/trumio-design-system";
import ProjectOverviewLoader from "./components/project-overview/ProjectOverviewLoader";

const ProjectDetailsLoader = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Top bar: Back button and project name/id */}
        <div className="flex items-center mb-6 gap-4">
          <Skeleton.Box className="h-8 w-40 rounded" />{" "}
          {/* Back to Projects button skeleton */}
          <div>
            <Skeleton.Paragraph className="h-8 w-64 rounded mb-2" />{" "}
            {/* Project name skeleton */}
            <Skeleton.Paragraph className="h-5 w-40 rounded" />{" "}
            {/* Project ID skeleton */}
          </div>
        </div>

        {/* Tabs skeleton */}
        <div className="flex justify-start mb-2">
          <div className="bg-white rounded-lg shadow-sm p-3 border-none">
            <div className="flex flex-row space-x-4">
              {[...Array(5)].map((_, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-start px-4 py-3 rounded-md"
                >
                  <Skeleton.Box className="h-5 w-24 mb-1 rounded" />{" "}
                  {/* Tab label */}
                  <Skeleton.Box className="h-3 w-20 rounded" />{" "}
                  {/* Tab description */}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project overview loader */}
        <div className="space-y-6">
          <ProjectOverviewLoader />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsLoader;
