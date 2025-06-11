import React from "react";
import { Activity } from "react-feather";
import { ActivityItemProps } from "@/constraints/types/dashboard-types";
import { formatEpochToHumanReadable } from "@/utils/date-utils";

// Activity Item Component
const ActivityItem: React.FC<ActivityItemProps> = ({ data }) => {
  return (
    <div className="flex items-start mb-4 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
      <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center text-primary-dark mr-3">
        <Activity size={16} />
      </div>
      <div>
        <p className="text-sm font-medium">{data.title}</p>
        <div className="flex-row items-center gap-2">
          <p className="text-xs text-gray-500">
            {formatEpochToHumanReadable(data.createdAt)}
          </p>
          <p className="text-xs text-gray-500">
            Performed by :{data.createdBy}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActivityItem;
