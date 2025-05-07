import { TrendingUp } from "lucide-react";
import MultipleLineChart from "@/components/common/charts/MultipleLineChart";

export const sentimentData = [
  {
    week: "W1",
    collaboration: 3,
    communication: 3,
    leadership: 2,
    effectiveness: 3,
    problemSolving: 2,
    innovation: 2,
  },
  {
    week: "W2",
    collaboration: 4,
    communication: 3,
    leadership: 3,
    effectiveness: 4,
    problemSolving: 3,
    innovation: 2,
  },
  {
    week: "W3",
    collaboration: 4,
    communication: 4,
    leadership: 3,
    effectiveness: 4,
    problemSolving: 4,
    innovation: 3,
  },
  {
    week: "W4",
    collaboration: 5,
    communication: 4,
    leadership: 4,
    effectiveness: 5,
    problemSolving: 4,
    innovation: 4,
  },
  {
    week: "W5",
    collaboration: 4,
    communication: 5,
    leadership: 4,
    effectiveness: 4,
    problemSolving: 5,
    innovation: 4,
  },
  {
    week: "W6",
    collaboration: 5,
    communication: 5,
    leadership: 5,
    effectiveness: 5,
    problemSolving: 5,
    innovation: 5,
  },
];

// Sample participants for dropdown
export const participants = [
  "Sarah Johnson",
  "Michael Chen",
  "Priya Patel",
  "David Rodriguez",
  "Emily Wilson",
];

export const chartData = [
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis",
    description: "Competency trends over time",
    component: (selectedParticipant: string) => (
      <MultipleLineChart
        title="Competency Trends"
        description={`${selectedParticipant}'s performance metrics over time`}
        data={sentimentData}
        config={{
          collaboration: {
            label: "Collaboration",
            color: "var(--color-primary)",
          },
          communication: {
            label: "Communication",
            color: "var(--color-cyan)",
          },
          leadership: {
            label: "Leadership",
            color: "var(--color-success)",
          },
          effectiveness: {
            label: "Effectiveness",
            color: "var(--color-purple)",
          },
          problemSolving: {
            label: "Problem Solving",
            color: "var(--color-orange)",
          },
          innovation: {
            label: "Innovation",
            color: "var(--color-error)",
          },
        }}
        xAxisKey="week"
        trendText="Overall improvement of 66.7% since Week 1"
        trendValue={true}
        footerText="Last 6 weeks"
        height={200}
      />
    ),
    icon: <TrendingUp size={16} />,
  },
];
