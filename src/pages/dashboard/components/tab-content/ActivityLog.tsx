import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ActivityLog: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>System Activity</CardTitle>
      <CardDescription>
        Monitor all system activities and events
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">Activity log would go here</p>
      </div>
    </CardContent>
  </Card>
);

export default ActivityLog;
