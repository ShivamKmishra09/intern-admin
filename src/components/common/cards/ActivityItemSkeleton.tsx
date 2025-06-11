import { Skeleton } from "@trumio/trumio-design-system";

const ActivityItemSkeleton = () => (
  <div className="flex items-start mb-4 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
    <Skeleton.Box className="h-8 w-8 rounded-full mr-3" />
    <div className="flex-1">
      <Skeleton.Box className="h-4 w-32 mb-2 rounded" />
      <Skeleton.Box className="h-3 w-24 mb-1 rounded" />
      <Skeleton.Box className="h-3 w-40 rounded" />
    </div>
  </div>
);

export default ActivityItemSkeleton;
