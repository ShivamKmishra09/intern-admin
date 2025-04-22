import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Activity,
  Users,
  Calendar,
  GitPullRequest,
  TrendingUp,
  BarChart,
  Shield,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import MultipleLineChart from "@/components/common/charts/MultipleLineChart";
import BarChartComponent from "@/components/common/charts/BarChart";
import DonutChart from "@/components/common/charts/DonutChart";
import { Button } from "@/components/ui/button";

interface GitHubAnalyticsProps {
  title: string;
  description: string;
}

// Sample data for charts
const commitActivityData = [
  { week: "W1", commits: 12, merges: 5 },
  { week: "W2", commits: 18, merges: 7 },
  { week: "W3", commits: 15, merges: 6 },
  { week: "W4", commits: 22, merges: 9 },
  { week: "W5", commits: 25, merges: 11 },
  { week: "W6", commits: 28, merges: 13 },
];

const prVelocityData = [
  { week: "W1", opened: 8, closed: 5 },
  { week: "W2", opened: 10, closed: 7 },
  { week: "W3", opened: 7, closed: 9 },
  { week: "W4", opened: 5, closed: 8 },
  { week: "W5", opened: 6, closed: 7 },
  { week: "W6", opened: 4, closed: 6 },
];

const securityData = [
  { day: "Mon", vulnerabilities: 5, fixes: 2 },
  { day: "Tue", vulnerabilities: 4, fixes: 3 },
  { day: "Wed", vulnerabilities: 3, fixes: 3 },
  { day: "Thu", vulnerabilities: 2, fixes: 4 },
  { day: "Fri", vulnerabilities: 1, fixes: 3 },
  { day: "Sat", vulnerabilities: 0, fixes: 1 },
  { day: "Sun", vulnerabilities: 0, fixes: 0 },
];

const maintainabilityData = [
  { week: "W1", score: 65, techDebt: 35 },
  { week: "W2", score: 68, techDebt: 32 },
  { week: "W3", score: 72, techDebt: 28 },
  { week: "W4", score: 75, techDebt: 25 },
  { week: "W5", score: 80, techDebt: 20 },
  { week: "W6", score: 85, techDebt: 15 },
];

const chartData = [
  {
    id: "commit-activity",
    title: "Commit Activity",
    description: "Weekly commit and merge frequency",
    component: (
      <MultipleLineChart
        title="Commit Activity"
        description="Weekly commit and merge frequency"
        data={commitActivityData}
        config={{
          commits: {
            label: "Commits",
            color: "var(--color-primary)",
          },
          merges: {
            label: "Merges",
            color: "var(--color-cyan)",
          },
        }}
        xAxisKey="week"
        trendText="Trending up by 16.7%"
        trendValue={true}
        footerText="Last 6 weeks"
        height={200}
      />
    ),
    icon: <Activity size={16} />,
  },
  {
    id: "pr-velocity",
    title: "PR Velocity",
    description: "PR open/close rates by week",
    component: (
      <BarChartComponent
        title="PR Velocity"
        description="PR open/close rates by week"
        data={prVelocityData}
        config={{
          opened: {
            label: "Opened PRs",
            color: "var(--color-primary)",
          },
          closed: {
            label: "Closed PRs",
            color: "var(--color-cyan)",
          },
        }}
        xAxisKey="week"
        footerText="27 PRs processed in the last 6 weeks"
      />
    ),
    icon: <GitPullRequest size={16} />,
  },
  {
    id: "security-metrics",
    title: "Security Metrics",
    description: "Daily security vulnerabilities and fixes",
    component: (
      <MultipleLineChart
        title="Security Metrics"
        description="Daily security vulnerabilities and fixes"
        data={securityData}
        config={{
          vulnerabilities: {
            label: "Vulnerabilities",
            color: "var(--color-primary)",
          },
          fixes: {
            label: "Fixes",
            color: "var(--color-cyan)",
          },
        }}
        xAxisKey="day"
        trendText="Security improving by 80% since Monday"
        trendValue={true}
        footerText="Last 7 days"
      />
    ),
    icon: <Shield size={16} />,
  },
  {
    id: "maintainability",
    title: "Maintainability",
    description: "Weekly code maintainability metrics",
    component: (
      <MultipleLineChart
        title="Maintainability"
        description="Weekly code maintainability metrics"
        data={maintainabilityData}
        config={{
          score: {
            label: "Maintainability Score",
            color: "var(--color-primary)",
          },
          techDebt: {
            label: "Technical Debt",
            color: "var(--color-cyan)",
          },
        }}
        xAxisKey="week"
        trendText="Code quality improving by 30.7%"
        trendValue={true}
        footerText="Last 6 weeks"
      />
    ),
    icon: <TrendingUp size={16} />,
  },
];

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
