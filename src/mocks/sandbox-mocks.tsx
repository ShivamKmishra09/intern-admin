import MultipleLineChart from "@/components/common/charts/MultipleLineChart";
import BarChartComponent from "@/components/common/charts/BarChart";
const chartData = {
  prs: {
    title: "Team's Pull Request Activity",
    description: "Weekly pull request activity",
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
  prMetrics: {
    title: "Individual Pull Request Metrics",
    description: "Weekly pull request metrics",
    config: {
      avgCodeSmells: {
        label: "Average Code Smells",
        color: "var(--color-primary)",
      },
      avgVulnerabilities: {
        label: "Average Vulnerabilities",
        color: "var(--color-cyan)",
      },
      avgCodeCoverage: {
        label: "Average Code Coverage",
        color: "var(--color-orange)",
      },
    },
    data: [
      {
        week: "W1",
        avgCodeSmells: 18,
        avgVulnerabilities: 22,
        avgCodeCoverage: 20,
      },
      {
        week: "W2",
        avgCodeSmells: 15,
        avgVulnerabilities: 19,
        avgCodeCoverage: 22,
      },
      {
        week: "W3",
        avgCodeSmells: 17,
        avgVulnerabilities: 21,
        avgCodeCoverage: 18,
      },
      {
        week: "W4",
        avgCodeSmells: 12,
        avgVulnerabilities: 15,
        avgCodeCoverage: 21,
      },
      {
        week: "W5",
        avgCodeSmells: 14,
        avgVulnerabilities: 13,
        avgCodeCoverage: 16,
      },
      {
        week: "W6",
        avgCodeSmells: 9,
        avgVulnerabilities: 11,
        avgCodeCoverage: 19,
      },
    ],
  },
};

export const chart = {
  prs: (
    <BarChartComponent
      title={chartData.prs.title}
      description={chartData.prs.description}
      data={chartData.prs.data}
      config={chartData.prs.config}
      xAxisKey="week"
      // trendText="Trending up by 16.7%"
      footerText="Last 6 weeks"
      className="h-full justify-end"
    />
  ),
  codeSmells: (
    <MultipleLineChart
      title={chartData.prMetrics.title}
      description={chartData.prMetrics.description}
      data={chartData.prMetrics.data}
      config={chartData.prMetrics.config}
      xAxisKey="week"
      // trendText="Trending up by 16.7%"
      trendValue={true}
      footerText="Last 6 weeks"
      height={200}
      className="shadow-none"
    />
  ),
};
