import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import {
  Percent,
  BarChart2,
  Users,
  DownloadCloud,
  ChevronRight,
} from "react-feather";

interface Team {
  id: number;
  name: string;
  avgScore: number;
  members: number;
  skills: string[];
}

interface Talent {
  id: number;
  name: string;
  resumeScore: number;
  assessmentScore: number;
  finalScore: number;
  team: string;
  skills: string[];
}

interface ScoreDistributionItem {
  range: string;
  count: number;
  height: string;
  color: string;
}

interface ResultsOverviewProps {
  teams: Team[];
  talents: Talent[];
  distribution: ScoreDistributionItem[];
  onNext: () => void;
}

const ResultsOverview: React.FC<ResultsOverviewProps> = ({
  teams,
  talents,
  distribution,
  onNext,
}) => (
  <Card className="border-0 shadow-none">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Percent size={20} />
        Talent Evaluation Results
      </CardTitle>
      <CardDescription>Scores & team assignments</CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-primary-light p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={18} /> Score Distribution
          </div>
          <div className="h-40 flex items-end space-x-2">
            {distribution.map((d, i) => (
              <div
                key={i}
                className={`${d.color} rounded-t-md flex-1 transition-all`}
                style={{ height: d.height }}
              />
            ))}
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <Users size={18} /> Teams
          </div>
          <div className="space-y-2">
            {teams.map((t) => (
              <div key={t.id} className="flex justify-between items-center">
                <span className="font-medium">{t.name}</span>
                <Badge variant="secondary">{t.members} members</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {["Name", "Resume", "Assessment", "Final", "Team"].map(
                (h, idx) => (
                  <th
                    key={idx}
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {talents.map((t) => (
              <tr key={t.id} className="hover:bg-gray-100">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {t.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {t.resumeScore}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {t.assessmentScore}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {t.finalScore}
                </td>
                <td className="px-6 py-4 text-sm">
                  <Badge variant="outline">{t.team}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CardContent>
    <CardFooter className="flex justify-end">
      <PrimaryButton onClick={onNext} className="flex items-center gap-2">
        Generate Projects <ChevronRight size={16} />
      </PrimaryButton>
    </CardFooter>
  </Card>
);

export default ResultsOverview;
