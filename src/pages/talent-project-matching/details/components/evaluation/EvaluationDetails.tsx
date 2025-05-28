import React from "react";
import { formatEpochToHumanReadable } from "@/utils/date-utils";

interface EvaluationDetailsProps {
  evaluatedAt?: number;
  totalTokens?: number;
  cost?: number;
}

const EvaluationDetails: React.FC<EvaluationDetailsProps> = ({
  evaluatedAt,
  totalTokens,
  cost,
}) => (
  <div className="space-y-2">
    <h4 className="font-medium">Evaluation Details</h4>
    <div className="bg-gray-50 p-3 rounded-lg space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Evaluated</span>
        <span>
          {evaluatedAt ? formatEpochToHumanReadable(evaluatedAt) : "N/A"}
        </span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Tokens Used</span>
        <span>{totalTokens?.toLocaleString() ?? "N/A"}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Cost</span>
        <span>${cost?.toFixed(4) ?? "N/A"}</span>
      </div>
    </div>
  </div>
);

export default EvaluationDetails;
