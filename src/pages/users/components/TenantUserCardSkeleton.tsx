import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const TenantUserCardSkeleton: React.FC = () => {
  return (
    <div className="h-full bg-white overflow-hidden border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="p-4 pb-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Skeleton.Box className="h-10 w-10 rounded-full" />
            <div>
              <Skeleton.Box className="h-5 w-48 mb-2 rounded" />
              <Skeleton.Box className="h-4 w-32 rounded" />
            </div>
          </div>
          <Skeleton.Box className="h-6 w-20 rounded-full" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pt-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded" />
            <div>
              <Skeleton.Box className="h-3 w-16 mb-1 rounded" />
              <Skeleton.Box className="h-4 w-32 rounded" />
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded" />
            <div>
              <Skeleton.Box className="h-3 w-20 mb-1 rounded" />
              <Skeleton.Box className="h-4 w-24 rounded" />
            </div>
          </div>
        </div>

        {/* Roles Section */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <Skeleton.Box className="h-3 w-16 mb-2 rounded" />
          <div className="flex flex-wrap gap-1">
            <Skeleton.Box className="h-5 w-16 rounded-full" />
            <Skeleton.Box className="h-5 w-20 rounded-full" />
          </div>
        </div>

        {/* Verification Status */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <Skeleton.Box className="h-3 w-32 mb-2 rounded" />
          <div className="flex gap-3">
            <Skeleton.Box className="h-5 w-5 rounded" />
            <Skeleton.Box className="h-5 w-5 rounded" />
          </div>
        </div>

        {/* Last Active */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <Skeleton.Box className="h-3 w-24 mb-1 rounded" />
          <Skeleton.Box className="h-4 w-32 rounded" />
        </div>
      </div>
    </div>
  );
};

export default TenantUserCardSkeleton;
