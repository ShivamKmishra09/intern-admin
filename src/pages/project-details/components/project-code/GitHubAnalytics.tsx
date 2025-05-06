import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chartData } from "../../../../mocks/project-code";
import { GitHubAnalyticsProps } from "@/constraints/types/project-details-types";

// Sample data for charts

const AnalyticsSection: React.FC = () => {
  const [currentChartIndex, setCurrentChartIndex] = useState(0);

  const nextChart = () => {
    setCurrentChartIndex((prev) => (prev + 2) % chartData.length);
  };

  const prevChart = () => {
    setCurrentChartIndex(
      (prev) => (prev - 2 + chartData.length) % chartData.length
    );
  };

  const currentChart = chartData[currentChartIndex];
  const nextChartIndex = (currentChartIndex + 1) % chartData.length;
  const hasNextChart = chartData.length > 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={prevChart}
            className="h-8 w-8 p-0 border-none"
          >
            <ChevronLeft size={16} />
          </Button>
          <span className="text-xs text-gray-500">
            {Math.floor(currentChartIndex / 2) + 1} /{" "}
            {Math.ceil(chartData.length / 2)}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={nextChart}
            className="h-8 w-8 p-0 border-none"
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[300px]">{currentChart.component}</div>

        {hasNextChart && (
          <div className="flex-1 min-w-[300px]">
            {chartData[nextChartIndex].component}
          </div>
        )}
      </div>

      <div className="flex justify-center gap-1 mt-2">
        {Array.from({ length: Math.ceil(chartData.length / 2) }).map(
          (_, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className={`w-2 h-2 p-0 rounded-full ${
                Math.floor(currentChartIndex / 2) === index
                  ? "bg-blue-500"
                  : "bg-gray-200"
              }`}
              onClick={() => setCurrentChartIndex(index * 2)}
            />
          )
        )}
      </div>
    </div>
  );
};

const GitHubAnalytics: React.FC<GitHubAnalyticsProps> = ({
  title,
  description,
}) => {
  return (
    <Card className="bg-white border-none shadow-none gap-y-0">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <BarChart size={18} />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <AnalyticsSection />
      </CardContent>
    </Card>
  );
};

export default GitHubAnalytics;
