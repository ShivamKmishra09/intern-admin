import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ActivityItem from "../../../../components/common/cards/ActivityItem";
import { getUserActivityService } from "@/services/dashboard-service";
import {
  UserActivityMeta,
  UserActivity,
} from "@/constraints/types/dashboard-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { UserActivityFilter } from "@/constraints/enums/core-enums";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { formatEpochToHumanReadable } from "@/utils/date-utils";

import ActivityItemSkeleton from "@/components/common/cards/ActivityItemSkeleton";
import { ActivityEmptyState } from "@/components/common/cards/EmptyActivity";

const SystemOverview: React.FC = () => {
  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };
  const loadMoreActivity = async (page: number, pageSize: number) => {
    try {
      const metaData: UserActivityMeta = {
        page,
        pageSize,
        filter: UserActivityFilter.ALL,
      };
      const { data, metadata } = await getUserActivityService(metaData);
      return {
        data,
        metadata,
      };
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Failed to load activity log"
      );
      return {
        data: [],
        metadata: {
          currentPage: page,
          pageSize,
          totalRecords: 0,
          hasNextPage: false,
        },
      };
    }
  };

  const loader = (
    <div className="space-y-4">
      {[...Array(5)].map((_, idx) => (
        <ActivityItemSkeleton key={idx} />
      ))}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 border-none shadow-card border-grey-border bg-white">
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
          <CardDescription>
            Key metrics and performance indicators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
            <p className="text-gray-500">Chart visualization would go here</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-card border-grey-border bg-white">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest system events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <PaginatedList
              renderItem={(item: UserActivity) => (
                <ActivityItem
                  key={item.id}
                  data={item}
                  formatDate={formatDate}
                />
              )}
              loadMore={loadMoreActivity}
              pageSize={5}
              className="p-2"
              loader={loader}
              emptyComponent={<ActivityEmptyState />}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemOverview;
