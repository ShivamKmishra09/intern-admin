import React from "react";
import ScoreCard from "./ScoreCard";

interface Section {
  name: string;
  score: number;
}

interface AssessmentResultsProps {
  sections: Section[];
}

const AssessmentResults: React.FC<AssessmentResultsProps> = ({ sections }) => (
  <div className="space-y-2">
    <h4 className="font-medium">Assessment Results</h4>
    <div className="grid grid-cols-2 gap-2">
      {sections.map((section, index) => (
        <ScoreCard
          key={index}
          label={section.name}
          value={section.score.toFixed(1)}
        />
      ))}
    </div>
  </div>
);

export default AssessmentResults;
