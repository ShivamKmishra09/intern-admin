import React from "react";
import ScoreCard from "./ScoreCard";

interface OverallScoresProps {
  totalScore?: number;
  assessmentScore?: number;
  resumeScore?: number;
}

const OverallScores: React.FC<OverallScoresProps> = ({
  totalScore,
  assessmentScore,
  resumeScore,
}) => (
  <div className="space-y-2">
    <h4 className="font-medium">Overall Scores</h4>
    <div className="grid grid-cols-3 gap-2">
      <ScoreCard label="Total Score" value={totalScore?.toFixed(1) ?? "N/A"} />
      <ScoreCard
        label="Assessment"
        value={assessmentScore?.toFixed(1) ?? "N/A"}
      />
      <ScoreCard label="Resume" value={resumeScore?.toFixed(1) ?? "N/A"} />
    </div>
  </div>
);

export default OverallScores;
