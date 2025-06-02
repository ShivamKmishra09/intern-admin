import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";
import { Mail } from "lucide-react";
const TeamCardLoader: React.FC = () => (
  <div className="overflow-hidden border border-gray-200 rounded-lg bg-white p-6 flex gap-6 items-start min-h-[200px]">
    {/* Avatar */}
    <div>
      <Skeleton.Box className="h-16 w-16 rounded-full mb-2" />
    </div>
    {/* Details */}
    <div className="flex-1">
      {/* Name */}
      <Skeleton.Paragraph className="w-32 mb-3" lines={1} />
      {/* Role */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-gray-400">Role:</span>
        <Skeleton.Box className="h-6 w-20 rounded" />
      </div>
      {/* Skills */}
      <div className="mb-3">
        <span className="text-xs text-gray-400">Skills:</span>
        <div className="flex gap-2 mt-1">
          <Skeleton.Box className="h-7 w-28 rounded" />
        </div>
      </div>
      {/* Tools */}
      <div>
        <span className="text-xs text-gray-400">Tools:</span>
        <div className="flex gap-2 mt-1">
          <Skeleton.Box className="h-7 w-24 rounded" />
        </div>
      </div>
      {/* Email */}
      <div className="flex items-center gap-2 mt-2">
        <Mail size={18} className="text-gray-300" />
        <Skeleton.Box className="h-5 w-36 rounded" />
      </div>
    </div>
  </div>
);

export default TeamCardLoader;
