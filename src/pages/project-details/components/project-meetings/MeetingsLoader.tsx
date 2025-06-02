import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const MeetingsCardSkeleton: React.FC = () => (
  <div className="border-none shadow-card transition-all hover:shadow-md overflow-hidden bg-white rounded-2xl mb-4 px-6 py-5 flex items-center justify-between">
    {/* Left: Icon and details */}
    <div className="flex items-center gap-4">
      <Skeleton.Box className="h-5 w-5 rounded-full" />
      <div>
        <Skeleton.Paragraph className="w-32 mb-2" lines={1} />
        <div className="flex items-center gap-3">
          <Skeleton.Box className="h-4 w-20 rounded" />
          <span className="text-gray-300">•</span>
          <Skeleton.Box className="h-4 w-28 rounded" />
        </div>
      </div>
    </div>
    {/* Right: Participants and expand button */}
    <div className="flex items-center gap-3">
      <Skeleton.Box className="h-8 w-36 rounded-full" />
      <Skeleton.Box className="h-8 w-8 rounded-md" />
    </div>
  </div>
);

export default MeetingsCardSkeleton;
