import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Skeleton } from "@trumio/trumio-design-system";

export const RoleCardSkeleton: React.FC = () => {
  return (
    <Card className="bg-white overflow-hidden border border-gray-100 shadow-sm">
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {/* Role display name skeleton - matches text-lg font-medium */}
              <Skeleton.Box className="h-6 w-40 rounded" />
              {/* User count badge skeleton - matches small badge */}
              <Skeleton.Box className="h-5 w-16 rounded-full" />
            </div>
            {/* Role description skeleton - matches text-sm */}
            <Skeleton.Box className="h-4 w-64 rounded mt-1" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center justify-between mt-2">
          {/* Permissions count text skeleton */}
          <Skeleton.Box className="h-4 w-24 rounded" />
          <div className="flex gap-2">
            {/* Action buttons skeleton - matches button sizes */}
            <Skeleton.Box className="h-8 w-20 rounded" />
            <Skeleton.Box className="h-8 w-12 rounded" />
            <Skeleton.Box className="h-8 w-14 rounded" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
