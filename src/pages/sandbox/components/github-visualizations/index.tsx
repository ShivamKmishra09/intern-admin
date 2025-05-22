import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { getPullRequestAnalytics } from "@/services/tpm-service";
import BarChartComponent from "@/components/common/charts/BarChart";
import MultipleLineChart from "@/components/common/charts/MultipleLineChart";

export default function GithubVisualizations() {
  const [selectedUser, setSelectedUser] = useState<string | undefined>();
  const [selectedProject, _setSelectedProject] = useState<string>("temp");
  const [teamPrData, setTeamPrData] = useState<any>(null);
  const [individualPrData, setIndividualPrData] = useState<any>(null);

  useEffect(() => {
    const fetchTeamData = async () => {
      if (!selectedProject) return;
      try {
        const data = await getPullRequestAnalytics(selectedProject);
        if (data) {
          setTeamPrData(data);
        }
      } catch (error) {
        console.error("Error fetching team PR data:", error);
      }
    };
    fetchTeamData();
  }, [selectedProject]);

  useEffect(() => {
    const fetchIndividualData = async () => {
      if (!selectedProject || !selectedUser) return;
      try {
        const data = await getPullRequestAnalytics(
          selectedProject,
          selectedUser
        );
        if (data) {
          setIndividualPrData(data);
        }
      } catch (error) {
        console.error("Error fetching individual PR data:", error);
      }
    };

    if (selectedUser) {
      fetchIndividualData();
    }
  }, [selectedProject, selectedUser]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 max-w-[800px]">
          {teamPrData ? (
            <BarChartComponent
              title={teamPrData.title}
              description={teamPrData.description}
              data={teamPrData.data}
              config={teamPrData.config}
              xAxisKey="week"
              footerText="Last 6 weeks"
              className="h-full justify-end"
            />
          ) : (
            <Card className="h-full flex items-center justify-center p-4 border-none">
              <p className="text-sm text-gray-500">Loading team data...</p>
            </Card>
          )}
        </div>
        <Card className="flex-1 max-w-[800px] border-none p-0">
          <div className="px-4 py-2 flex items-center">
            <Select onValueChange={setSelectedUser} value={selectedUser}>
              <SelectTrigger>
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent className="border-none">
                <SelectItem value="Notorious97">Notorious</SelectItem>
                <SelectItem value="saharoysoham">Saharoy Soham</SelectItem>
                <SelectItem value="ria-naik">Ria Naik</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {selectedUser && individualPrData ? (
            <MultipleLineChart
              title={individualPrData.title}
              description={individualPrData.description}
              data={individualPrData.data}
              config={individualPrData.config}
              xAxisKey="week"
              trendValue={true}
              footerText="Last 6 weeks"
              height={200}
              className="shadow-none"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-[200px]">
              <p className="text-sm text-gray-500">
                {selectedUser
                  ? "Loading user data..."
                  : "Select a user to view more metrics"}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
