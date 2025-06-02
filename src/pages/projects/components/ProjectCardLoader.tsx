import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const ProjectCardLoader: React.FC = () => (
  <div className="mb-4 bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
    <div className="p-6">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          {/* Project Name */}
          <Skeleton.Paragraph className="mb-2" lines={1} />
          {/* Description */}
          <Skeleton.Paragraph className="mb-3" lines={2} />
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            <Skeleton.Box className="h-6 w-20 rounded" />
            <Skeleton.Box className="h-6 w-24 rounded" />
            <Skeleton.Box className="h-6 w-28 rounded" />
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 ml-4">
          {/* PRs */}
          <Skeleton.Box className="h-6 w-24 rounded" />
          {/* Team members */}
          <Skeleton.Box className="h-6 w-16 rounded" />
        </div>
      </div>
      {/* Created/Updated */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <Skeleton.Box className="h-8 w-24 rounded-full" />
          <div>
            <Skeleton.Paragraph className="mb-1" lines={1} />
            <Skeleton.Paragraph lines={1} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton.Box className="h-8 w-24 rounded-full" />
          <div>
            <Skeleton.Paragraph className="mb-1" lines={1} />
            <Skeleton.Paragraph lines={1} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProjectCardLoader;
