import { Skeleton } from "@trumio/trumio-design-system";
import { Card } from "@/components/ui/card";

const MeetingAttandanceCardSkeleton: React.FC = () => (
  <Card className="p-0 bg-white border border-gray-100 shadow-sm">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 px-4 pt-4 pb-2">
      <div className="flex items-center gap-2">
        {/* Calendar icon skeleton */}
        <Skeleton.Box className="h-5 w-5 rounded-full" />
        {/* Meeting title skeleton */}
        <Skeleton.Box className="h-5 w-32" />
        {/* Date skeleton */}
        <Skeleton.Box className="h-4 w-20" />
      </div>
      <div className="flex items-center gap-3">
        {/* Duration icon and text skeleton */}
        <Skeleton.Box className="h-4 w-16" />
      </div>
    </div>
    <div className="px-4 pb-4">
      <div className="bg-gray-50 rounded-lg p-2 mt-2">
        {/* Table header skeleton */}
        <div className="flex font-semibold text-xs text-gray-600 border-b border-gray-200 pb-1 mb-1">
          <Skeleton.Box className="h-4 w-1/3" />
          <Skeleton.Box className="h-4 w-1/3" />
          <Skeleton.Box className="h-4 w-1/3" />
        </div>
        {/* Table rows skeleton (repeat as needed for loading rows) */}
        {[...Array(2)].map((_, idx) => (
          <div
            key={idx}
            className="flex items-center text-xs text-gray-700 py-1 border-b last:border-b-0 border-gray-100"
          >
            <Skeleton.Box className="h-4 w-1/3" />
            <Skeleton.Box className="h-4 w-1/3" />
            <Skeleton.Box className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  </Card>
);

export default MeetingAttandanceCardSkeleton;
