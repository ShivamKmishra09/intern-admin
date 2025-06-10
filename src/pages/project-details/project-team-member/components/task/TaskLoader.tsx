import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const TaskCardLoader: React.FC = () => (
  <div className="flex flex-col md:flex-row md:items-center justify-between p-3 bg-gray-50 rounded-lg gap-2">
    <div className="flex-1">
      {/* Title skeleton */}
      <Skeleton.Box className="h-5 w-40 mb-2" />
      {/* Meta info skeletons */}
      <div className="flex flex-wrap gap-4 text-sm">
        <Skeleton.Box className="h-4 w-24" />
        <Skeleton.Box className="h-4 w-20" />
        <Skeleton.Box className="h-4 w-28" />
      </div>
    </div>
    <div className="flex flex-col items-end min-w-[120px]">
      {/* Status/Progress skeleton */}
      <Skeleton.Box className="h-6 w-24 mb-1" />
      <Skeleton.Box className="h-2 w-24" />
    </div>
  </div>
);

export default TaskCardLoader;
