import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const DevelopmentQualityLoader: React.FC = () => (
  <div className="flex flex-col md:flex-row md:items-start justify-between p-3 bg-gray-50 rounded-lg gap-3">
    <div className="flex-1">
      {/* Title skeleton */}
      <div className="flex items-center gap-2 mb-2">
        <Skeleton.Box className="h-4 w-4" />
        <Skeleton.Box className="h-5 w-32" />
      </div>

      {/* Meta info skeletons */}
      <div className="flex flex-wrap gap-4 text-sm mb-2">
        <div className="flex items-center gap-1">
          <Skeleton.Box className="h-3 w-3" />
          <Skeleton.Box className="h-4 w-24" />
        </div>
        <div className="flex items-center gap-1">
          <Skeleton.Box className="h-3 w-3" />
          <Skeleton.Box className="h-4 w-20" />
        </div>
      </div>

      {/* Summary text skeleton */}
      <Skeleton.Box className="h-4 w-full mb-1" />
      <Skeleton.Box className="h-4 w-3/4" />

      {/* Analysis flags skeleton */}
      <div className="flex gap-1 mt-2">
        <Skeleton.Box className="h-5 w-16" />
        <Skeleton.Box className="h-5 w-20" />
      </div>
    </div>

    <div className="flex flex-col items-end gap-2 min-w-[120px]">
      {/* Grade badge skeleton */}
      <Skeleton.Box className="h-6 w-20" />
      {/* Date skeleton */}
      <Skeleton.Box className="h-3 w-24" />
    </div>
  </div>
);

export default DevelopmentQualityLoader;
