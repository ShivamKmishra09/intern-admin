import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const UserCardSkeleton: React.FC = () => {
  return (
    <div className="rounded-lg p-4 mb-3 bg-white shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            {/* Avatar skeleton */}
            <Skeleton.Box className="h-10 w-10 rounded-full" />
          </div>
          <div className="flex-1">
            {/* Name skeleton - expanded width */}
            <Skeleton.Box className="h-4 w-48 mb-2 rounded" />
            {/* Email skeleton - expanded width */}
            <div className="flex items-center">
              <Skeleton.Box className="h-3 w-3 rounded mr-1" />
              <Skeleton.Box className="h-3 w-56 rounded" />
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          {/* Action buttons skeleton */}
          <Skeleton.Box className="h-8 w-8 rounded" />
          <Skeleton.Box className="h-8 w-8 rounded" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <div className="text-xs text-gray-500 mb-1">Roles</div>
          <div className="flex flex-wrap gap-1">
            {/* Role badges skeleton */}
            <Skeleton.Box className="h-5 w-16 rounded-full" />
            <Skeleton.Box className="h-5 w-12 rounded-full" />
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Status</div>
          {/* Status badge skeleton */}
          <Skeleton.Box className="h-5 w-20 rounded-full" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-300 pt-3 mt-2">
        <div className="text-xs text-gray-500 flex items-center">
          {/* Last login skeleton - expanded width */}
          <Skeleton.Box className="h-3 w-3 rounded mr-1" />
          <Skeleton.Box className="h-3 w-44 rounded" />
        </div>
        {/* Permissions button skeleton */}
        <Skeleton.Box className="h-6 w-24 rounded" />
      </div>
    </div>
  );
};

export default UserCardSkeleton;
