import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

export const ProjectOverviewLoader: React.FC = () => (
  <div className="space-y-6">
    {/* Overview Card */}
    <div className="bg-white border-none rounded-lg p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Paragraph className="mb-1" lines={1} />
        </div>
        <Skeleton.Box className="h-7 w-24 rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Skeleton.Paragraph className="mb-4" lines={3} />
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Box className="h-3 w-full rounded mb-4" />
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <div className="flex gap-2 mb-4">
            <Skeleton.Box className="h-6 w-24 rounded" />
            <Skeleton.Box className="h-6 w-20 rounded" />
          </div>
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Box className="h-6 w-40 rounded" />
        </div>
        <div>
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Box className="h-6 w-24 rounded mb-4" />
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Box className="h-6 w-32 rounded mb-4" />
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Box className="h-6 w-40 rounded mb-2" />
          <Skeleton.Box className="h-6 w-40 rounded" />
        </div>
      </div>
    </div>
    {/* Milestones Card */}
    <div className="bg-white border-none rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <Skeleton.Paragraph className="mb-2" lines={1} />
          <Skeleton.Paragraph className="mb-1" lines={1} />
        </div>
        <Skeleton.Box className="h-7 w-24 rounded" />
      </div>
      <div className="space-y-4">
        {[...Array(2)].map((_, idx) => (
          <MilestoneItemSkeleton key={idx} />
        ))}
      </div>
    </div>
  </div>
);

// Milestone skeleton for use in the milestones list
export const MilestoneItemSkeleton: React.FC = () => (
  <div className="space-y-2 rounded-lg p-4 bg-gray-50">
    <div className="flex justify-between items-start">
      <div>
        <Skeleton.Paragraph className="mb-2" lines={1} />
        <Skeleton.Paragraph className="mb-1" lines={1} />
      </div>
      <div className="flex flex-col items-end gap-2">
        <Skeleton.Box className="h-6 w-20 rounded" />
        <Skeleton.Box className="h-4 w-28 rounded" />
      </div>
    </div>
    <div className="space-y-1 mt-3">
      <Skeleton.Paragraph className="mb-1" lines={1} />
      <Skeleton.Box className="h-2 w-full rounded" />
    </div>
    <div className="flex gap-3 mt-4">
      <Skeleton.Box className="h-8 w-32 rounded" />
      <Skeleton.Box className="h-8 w-32 rounded" />
    </div>
  </div>
);

export default ProjectOverviewLoader;
