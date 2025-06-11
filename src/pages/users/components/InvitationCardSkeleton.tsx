import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@trumio/trumio-design-system";

const InvitationCardSkeleton: React.FC = () => (
  <Card className="h-full bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
    <CardHeader className="p-6 pb-2 border-b border-gray-100">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-gray-100 rounded-full p-2">
            <Skeleton.Box className="h-[18px] w-[18px] rounded" />
          </div>
          <div>
            <Skeleton.Box className="h-4 w-44 mb-1 rounded" />
            <Skeleton.Box className="h-3 w-16 rounded" />
          </div>
        </div>
        <Skeleton.Box className="h-6 w-16 rounded-full" />
      </div>
    </CardHeader>

    <CardContent className="p-4 pt-3">
      <div className="flex justify-between gap-10 text-sm">
        <div className="flex items-start gap-2">
          <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
          <div>
            <Skeleton.Box className="h-3 w-12 mb-1 rounded" />
            <Skeleton.Box className="h-4 w-48 rounded" />
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
          <div>
            <Skeleton.Box className="h-3 w-8 mb-1 rounded" />
            <Skeleton.Box className="h-4 w-12 rounded" />
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
            <div>
              <Skeleton.Box className="h-3 w-12 mb-1 rounded" />
              <Skeleton.Box className="h-4 w-32 rounded" />
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
            <div>
              <Skeleton.Box className="h-3 w-16 mb-1 rounded" />
              <Skeleton.Box className="h-4 w-32 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Token Expiry Skeleton */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-start gap-2">
          <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
          <div>
            <Skeleton.Box className="h-3 w-16 mb-1 rounded" />
            <Skeleton.Box className="h-4 w-32 rounded" />
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <Skeleton.Box className="h-3 w-8 mb-2 rounded" />
        <div className="flex flex-wrap gap-1">
          <Skeleton.Box className="h-6 w-32 rounded-full" />
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <Skeleton.Box className="h-3 w-16 mb-1 rounded" />
        <Skeleton.Box className="h-4 w-52 rounded" />
      </div>
    </CardContent>
  </Card>
);

export default InvitationCardSkeleton;
