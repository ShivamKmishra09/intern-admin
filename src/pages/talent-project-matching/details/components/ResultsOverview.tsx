import React, { useState, useMemo } from "react";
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
  ChevronRight,
  AlertTriangle,
  Search,
} from "react-feather";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { Input } from "@/components/ui/input";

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
  allottedTeam: string; // Initial team assignment
  team: string; // Current team after modifications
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
  onTeamChange?: (talentId: number, newTeam: string) => void;
}

const ResultsOverview: React.FC<ResultsOverviewProps> = ({
  teams,
  talents,
  distribution,
  onNext,
  onTeamChange,
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter talents based on search query for the main table
  const filteredTalents = useMemo(() => {
    if (!searchQuery.trim()) return talents;
    const query = searchQuery.toLowerCase();
    return talents.filter(
      (talent) =>
        talent.name.toLowerCase().includes(query) ||
        talent.skills.some((skill) => skill.toLowerCase().includes(query))
    );
  }, [talents, searchQuery]);

  // Calculate team sizes and validate
  const teamSizes = teams.reduce(
    (acc, team) => {
      const size = talents.filter((t) => t.team === team.name).length;
      return { ...acc, [team.name]: size };
    },
    {} as Record<string, number>
  );

  const hasInvalidTeamSizes = Object.entries(teamSizes).some(
    ([teamName, size]) =>
      size !== teams.find((t) => t.name === teamName)?.members
  );

  const handleTeamChange = (talentId: number, newTeam: string) => {
    if (onTeamChange) {
      onTeamChange(talentId, newTeam);
      showToastMessage(ToastType.SUCCESS, "Team updated successfully");
    }
  };

  const EmptyState = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <Search className="text-gray-400 mb-2" size={24} />
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );

  const TeamDetailsDialog = () => (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users size={20} />
            Team Details
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[calc(80vh-180px)]">
          {teams.length === 0 ? (
            <EmptyState message="No teams available" />
          ) : (
            <div className="space-y-4 pr-4">
              {teams.map((team) => {
                const teamTalents = talents.filter((t) => t.team === team.name);
                return (
                  <div key={team.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium">{team.name}</h3>
                      <Badge variant="secondary">
                        {teamTalents.length} members
                      </Badge>
                    </div>
                    {teamTalents.length === 0 ? (
                      <EmptyState message="No talents found in this team" />
                    ) : (
                      <div className="space-y-2">
                        {teamTalents.map((talent) => (
                          <div
                            key={talent.id}
                            className="flex items-center justify-between bg-white p-2 rounded"
                          >
                            <div className="flex flex-col">
                              <span className="font-medium">{talent.name}</span>
                              <span className="text-xs text-gray-500">
                                {talent.skills.join(", ")}
                              </span>
                            </div>
                            <div className="flex flex-col items-end">
                              <span className="text-sm text-gray-500">
                                Score: {talent.finalScore}
                              </span>
                              {talent.team !== talent.allottedTeam && (
                                <span className="text-xs text-primary">
                                  Moved from {talent.allottedTeam}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <div>
          <CardTitle className="flex items-center gap-2">
            <Percent size={20} />
            Talent Evaluation Results
          </CardTitle>
          <CardDescription>Scores & team assignments</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {hasInvalidTeamSizes && (
          <Alert variant="destructive">
            <AlertTriangle className="text-yellow-600" size={16} />
            <AlertTitle>Team Size Mismatch</AlertTitle>
            <AlertDescription>
              Some teams have incorrect number of members. Please adjust team
              assignments.
            </AlertDescription>
          </Alert>
        )}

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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users size={18} /> Teams
              </div>
              <button
                onClick={() => setIsDialogOpen(true)}
                className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/90 transition-colors cursor-pointer font-semibold"
              >
                View All
                <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-2">
              {teams.map((t) => (
                <div key={t.id} className="flex justify-between items-center">
                  <span className="font-medium">{t.name}</span>
                  <Badge variant="secondary">
                    {teamSizes[t.name] || 0} / {t.members} members
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="mb-4 relative">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={16}
              />
              <Input
                type="text"
                placeholder="Search talents by name or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-full max-w-sm"
              />
            </div>
          </div>
          {filteredTalents.length === 0 ? (
            <EmptyState
              message={
                searchQuery
                  ? "No talents found matching your search"
                  : "No talents available"
              }
            />
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Name",
                    "Resume",
                    "Assessment",
                    "Final",
                    "Allotted Team",
                    "Current Team",
                  ].map((h, idx) => (
                    <th
                      key={idx}
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTalents.map((t) => (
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
                      <span className="text-sm font-medium text-gray-600">
                        {t.allottedTeam}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Select
                        value={t.team}
                        onValueChange={(value) => handleTeamChange(t.id, value)}
                      >
                        <SelectTrigger className="w-[120px]">
                          <SelectValue>
                            <span
                              className={`text-sm font-medium ${t.team !== t.allottedTeam ? "text-primary" : "text-gray-600"}`}
                            >
                              {t.team}
                            </span>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {teams.map((team) => (
                            <SelectItem key={team.id} value={team.name}>
                              {team.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <PrimaryButton
          onClick={onNext}
          className="flex items-center gap-2"
          disabled={hasInvalidTeamSizes}
        >
          Assign Projects <ChevronRight size={16} />
        </PrimaryButton>
      </CardFooter>

      <TeamDetailsDialog />
    </Card>
  );
};

export default ResultsOverview;
