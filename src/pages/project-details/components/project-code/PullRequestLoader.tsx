import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const PullRequestLoader: React.FC = () => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 mb-4">
    <div className="flex items-start justify-between">
      {/* Left: PR info */}
      <div className="flex-1 min-w-0">
        {/* PR title */}
        <Skeleton.Paragraph className="w-3/4 mb-2" lines={1} />
        {/* User and date */}
        <div className="flex items-center gap-2 mb-2">
          <Skeleton.Box className="h-7 w-7 rounded-full" />
          <Skeleton.Box className="h-4 w-24 rounded" />
          <span className="text-gray-400">·</span>
          <Skeleton.Box className="h-4 w-20 rounded" />
        </div>
        {/* LLM Analysis */}
        <div className="flex items-center gap-2 mt-2">
          <Skeleton.Box className="h-5 w-5 rounded-full" />
          <Skeleton.Box className="h-4 w-32 rounded" />
        </div>
      </div>
      {/* Right: Status badge */}
      <div className="flex flex-col items-end gap-2">
        <Skeleton.Box className="h-7 w-14 rounded-full" />
      </div>
    </div>
  </div>
);

export default PullRequestLoader;
