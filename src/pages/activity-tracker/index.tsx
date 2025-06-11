import React, { useCallback, useRef, useEffect } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import ActivityItem from "@/components/common/cards/ActivityItem";
import { getUserActivityService } from "@/services/dashboard-service";
import {
  UserActivity,
  UserActivityMeta,
} from "@/constraints/types/dashboard-types";
import { ToastType, UserActivityFilter } from "@/constraints/enums/core-enums";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import ActivityItemSkeleton from "@/components/common/cards/ActivityItemSkeleton";
import { ActivityEmptyState } from "@/components/common/cards/EmptyActivity";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { showToastMessage } from "@/utils/core-utils";

const ActivityTracker: React.FC = () => {
  const firstPageLoaded = useRef(false);

  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };

  const loadMoreActivity = useCallback(
    async (page: number, pageSize: number) => {
      if (page === 1 && firstPageLoaded.current) {
        return {
          data: [],
          metadata: {
            currentPage: 1,
            pageSize,
            totalRecords: 0,
            hasNextPage: true,
          },
        };
      }
      if (page === 1) {
        firstPageLoaded.current = true;
      }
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
    },
    []
  );

  const loader = (
    <div className="space-y-4">
      {[...Array(5)].map((_, idx) => (
        <ActivityItemSkeleton key={idx} />
      ))}
    </div>
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <Card className="w-full h-full border-none shadow-card border-grey-border bg-white flex flex-col items-center">
        <CardHeader className="w-full flex flex-col items-center">
          <CardTitle className="text-center w-full">Activity Tracker</CardTitle>
          <CardDescription className="text-center w-full">
            All recent system activities and events
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0 w-full flex flex-col items-center">
          <div className="w-full max-w-2xl">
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
              emptyComponent={
                <div className="flex justify-center">
                  <ActivityEmptyState />
                </div>
              }
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityTracker;
