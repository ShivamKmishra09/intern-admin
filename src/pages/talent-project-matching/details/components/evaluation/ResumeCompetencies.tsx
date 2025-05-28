import React from "react";
import ScoreCard from "./ScoreCard";

interface Competency {
  name: string;
  score: number;
}

interface ResumeCompetenciesProps {
  competencies: Competency[];
}

const ResumeCompetencies: React.FC<ResumeCompetenciesProps> = ({
  competencies,
}) => (
  <div className="space-y-2">
    <h4 className="font-medium">Resume Competencies</h4>
    <div className="grid grid-cols-2 gap-2">
      {competencies.map((competency, index) => (
        <ScoreCard
          key={index}
          label={competency.name}
          value={competency.score.toFixed(1)}
        />
      ))}
    </div>
  </div>
);

export default ResumeCompetencies;
