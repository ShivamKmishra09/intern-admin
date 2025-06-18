import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@trumio/trumio-design-system";

const InvitationCardSkeleton: React.FC = () => (
  <Card className="h-full bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border-0">
    <CardHeader className="px-3 border-b border-gray-100">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-gray-100 rounded-full p-2">
            <Skeleton.Box className="h-[16px] w-[16px] rounded" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Skeleton.Box className="h-4 w-44 mb-1 rounded" />
              <Skeleton.Box className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton.Box className="h-3 w-16 rounded" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton.Box className="h-7 w-20 rounded" />
          <Skeleton.Box className="h-7 w-20 rounded" />
        </div>
      </div>
    </CardHeader>

    <CardContent className="px-3">
      {/* Created and Token Expiry */}
      <div className="grid grid-cols-2 gap-2 text-sm">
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
            <div className="flex items-center gap-2">
              <Skeleton.Box className="h-4 w-32 rounded" />
              <Skeleton.Box className="h-5 w-16 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Roles and Invited By */}
      <div className="mt-2 pt-2 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
            <div>
              <Skeleton.Box className="h-3 w-8 mb-1 rounded" />
              <Skeleton.Box className="h-6 w-32 rounded-full" />
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Skeleton.Box className="h-4 w-4 rounded mt-0.5" />
            <div>
              <Skeleton.Box className="h-3 w-16 mb-1 rounded" />
              <Skeleton.Box className="h-4 w-48 rounded" />
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default InvitationCardSkeleton;
