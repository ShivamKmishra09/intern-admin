import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, AlertTriangle, CheckCircle } from "react-feather";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface Talent {
  id: number;
  name: string;
  email: string;
  skills: string[];
  resumeScore?: number;
  assessmentScore?: number;
  finalScore?: number;
  evaluationStatus?: "pending" | "in_progress" | "completed" | "error";
  errorMessage?: string;
}

interface TalentEvaluationStepProps {
  talents: Talent[];
  onFormTeams: () => void;
}

const TalentEvaluationStep: React.FC<TalentEvaluationStepProps> = ({
  talents,
  onFormTeams,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [manualScore, setManualScore] = useState<{ [key: number]: number }>({});

  const filteredTalents = talents.filter(
    (talent) =>
      talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const getEvaluationStatus = (talent: Talent) => {
    switch (talent.evaluationStatus) {
      case "pending":
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-600">
            Pending
          </Badge>
        );
      case "in_progress":
        return (
          <Badge variant="secondary" className="bg-blue-100 text-blue-600">
            In Progress
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-600">
            Completed
          </Badge>
        );
      case "error":
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-600">
            Error
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleManualScoreChange = (talentId: number, score: string) => {
    const numericScore = parseInt(score);
    if (!isNaN(numericScore) && numericScore >= 0 && numericScore <= 100) {
      setManualScore((prev) => ({ ...prev, [talentId]: numericScore }));
    }
  };

  const allEvaluationsCompleted = talents.every(
    (talent) =>
      talent.evaluationStatus === "completed" ||
      (talent.evaluationStatus === "error" && manualScore[talent.id])
  );

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Talent Evaluation Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={16}
              />
              <Input
                placeholder="Search talents by name, email, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {filteredTalents.map((talent) => (
              <div
                key={talent.id}
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium">{talent.name}</p>
                    <p className="text-sm text-gray-500">{talent.email}</p>
                  </div>
                  {getEvaluationStatus(talent)}
                </div>

                {talent.evaluationStatus === "in_progress" && (
                  <div className="space-y-2">
                    <Progress value={75} className="h-2" />
                    <p className="text-sm text-gray-500 text-right">75%</p>
                  </div>
                )}

                {talent.evaluationStatus === "error" && (
                  <div className="space-y-3">
                    <Alert variant="destructive">
                      <AlertTriangle className="text-red-600" size={16} />
                      <AlertTitle>Evaluation Failed</AlertTitle>
                      <AlertDescription>{talent.errorMessage}</AlertDescription>
                    </Alert>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        placeholder="Enter manual score"
                        value={manualScore[talent.id] || ""}
                        onChange={(e) =>
                          handleManualScoreChange(talent.id, e.target.value)
                        }
                        className="w-32"
                      />
                      <Button
                        variant="outline"
                        onClick={() =>
                          setManualScore((prev) => {
                            const newScores = { ...prev };
                            delete newScores[talent.id];
                            return newScores;
                          })
                        }
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                )}

                {talent.evaluationStatus === "completed" && (
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Resume Score</p>
                      <p className="text-lg font-medium">
                        {talent.resumeScore}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Assessment Score</p>
                      <p className="text-lg font-medium">
                        {talent.assessmentScore}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Final Score</p>
                      <p className="text-lg font-medium">
                        {talent.finalScore}%
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4">
            <div className="flex items-center gap-2">
              {allEvaluationsCompleted ? (
                <CheckCircle className="text-green-500" size={16} />
              ) : (
                <AlertTriangle className="text-yellow-500" size={16} />
              )}
              <p className="text-sm text-gray-500">
                {allEvaluationsCompleted
                  ? "All evaluations completed"
                  : "Some evaluations are still in progress"}
              </p>
            </div>
            <PrimaryButton
              onClick={onFormTeams}
              disabled={!allEvaluationsCompleted}
            >
              Form Teams
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentEvaluationStep;
