import React from "react";
import { Activity } from "react-feather";
import { ActivityItemProps } from "@/constraints/types/dashboard-types";

// Activity Item Component
const ActivityItem: React.FC<ActivityItemProps> = () => {
  return (
    <div className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
      <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center text-primary-dark mr-3">
        <Activity size={16} />
      </div>
      <div>
        <p className="text-sm font-medium">New tenant onboarded</p>
        <p className="text-xs text-gray-500">2 hours ago</p>
      </div>
    </div>
  );
};

export default ActivityItem;
