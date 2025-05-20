import { Activity } from "lucide-react";
import MultipleLineChart from "@/components/common/charts/MultipleLineChart";

const chartData = {
  prs: {
    config: {
      notorious: {
        label: "Notorious",
        color: "var(--color-primary)",
      },
      praneeth: {
        label: "Praneeth",
        color: "var(--color-cyan)",
      },
      ria: {
        label: "Ria",
        color: "var(--color-orange)",
      },
    },
    data: [
      {
        week: "W1",
        praneeth: 10,
        notorious: 9,
        ria: 10,
      },
      {
        week: "W2",
        praneeth: 14,
        notorious: 15,
        ria: 12,
      },
      {
        week: "W3",
        praneeth: 16,
        notorious: 12,
        ria: 14,
      },
      {
        week: "W4",
        praneeth: 18,
        notorious: 13,
        ria: 16,
      },
      {
        week: "W5",
        praneeth: 12,
        notorious: 14,
        ria: 18,
      },
      {
        week: "W6",
        praneeth: 14,
        notorious: 11,
        ria: 12,
      },
    ],
  },
};

export const chart = {
  id: "pr-activity",
  component: (
    <MultipleLineChart
      title="Pull Request Activity"
      description="Weekly pull request activity"
      data={chartData.prs.data}
      config={chartData.prs.config}
      xAxisKey="week"
      trendText="Trending up by 16.7%"
      trendValue={true}
      footerText="Last 6 weeks"
      height={200}
    />
  ),
  icon: <Activity size={16} />,
};
