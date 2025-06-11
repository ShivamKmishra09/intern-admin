import React, { useEffect, useState } from "react";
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
import { UserActivityFilter } from "@/constraints/enums/core-enums";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { useCoreStore } from "@/stores/core-store";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";

import ActivityItemSkeleton from "@/components/common/cards/ActivityItemSkeleton";
import { ActivityEmptyState } from "@/components/common/cards/EmptyActivity";

const SystemOverview: React.FC = () => {
  const userDetails = useCoreStore((state) => state.userDetails);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const metaData: UserActivityMeta = {
          page: 1,
          pageSize: 5,
          filter: UserActivityFilter.ALL,
        };
        const { data } = await getUserActivityService(metaData);
        setActivities(data);
      } catch (error) {
        showToastMessage(
          ToastType.ERROR,
          error instanceof Error ? error.message : "Failed to load activity log"
        );
        setActivities([]);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };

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

      {userDetails.selectedTenant === null && (
        <Card className="border-none shadow-card border-grey-border bg-white">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                // Show skeletons while loading
                [...Array(5)].map((_, idx) => (
                  <ActivityItemSkeleton key={idx} />
                ))
              ) : activities.length === 0 ? (
                <ActivityEmptyState />
              ) : (
                activities.map((item) => (
                  <ActivityItem
                    key={item.id}
                    data={item}
                    formatDate={formatDate}
                  />
                ))
              )}
              <button
                className="mt-2 text-primary underline"
                onClick={() => navigate(routes.activityTracker.generate())}
              >
                See All
              </button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SystemOverview;
