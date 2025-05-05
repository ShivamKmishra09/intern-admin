import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart } from "lucide-react";
import AnalyticsSection from "./AnalyticsSection";

const MeetingAnalytics: React.FC = () => {
  return (
    <Card className="bg-white border-none shadow-none gap-y-0">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <BarChart size={18} />
            Meeting Analytics
          </CardTitle>
          <CardDescription>
            Performance metrics and participation analysis
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <AnalyticsSection />
      </CardContent>
    </Card>
  );
};

export default MeetingAnalytics;
