import { chart } from "../../../../mocks/sandbox-mocks";

export default function GithubVisualizations() {
  const currentChart = chart;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 max-w-[800px]">{currentChart.component}</div>
      </div>
    </div>
  );
}
