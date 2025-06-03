import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const TenantCardSkeleton: React.FC = () => (
  <div className="flex items-center justify-between bg-white rounded-2xl shadow-sm px-6 py-5 mb-4">
    {/* Left: Avatar and details */}
    <div className="flex items-center gap-4">
      <Skeleton.Box className="h-12 w-12 rounded-full" />
      <div>
        <Skeleton.Paragraph className="w-40 mb-2" lines={1} />
        <Skeleton.Paragraph className="w-24 mb-1" lines={1} />
        <Skeleton.Paragraph className="w-32" lines={1} />
      </div>
    </div>
    {/* Right: Edit/Delete icons */}
    <div className="flex items-center gap-4">
      <Skeleton.Box className="h-6 w-6 rounded" />
      <Skeleton.Box className="h-6 w-6 rounded" />
    </div>
  </div>
);

const TenantListSkeleton: React.FC = () => (
  <div className="flex flex-col gap-4">
    {[...Array(3)].map((_, idx) => (
      <TenantCardSkeleton key={idx} />
    ))}
  </div>
);

export default TenantListSkeleton;
