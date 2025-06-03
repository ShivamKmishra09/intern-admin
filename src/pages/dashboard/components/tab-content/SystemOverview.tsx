import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ActivityItem from "../../../../components/common/cards/ActivityItem";

const SystemOverview: React.FC = () => (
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
          {[1, 2, 3, 4, 5].map((item) => (
            <ActivityItem key={item} id={item} />
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

export default SystemOverview;
