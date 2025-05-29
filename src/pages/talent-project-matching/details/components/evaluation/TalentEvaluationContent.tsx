import React from "react";
import { TalentEvaluationStatus } from "@/constraints/enums/tpm-enums";
import { AlertTriangle } from "react-feather";
import OverallScores from "./OverallScores";
import EvaluationDetails from "./EvaluationDetails";
import AssessmentResults from "./AssessmentResults";
import ResumeCompetencies from "./ResumeCompetencies";
import { Talent } from "@/constraints/types/tpm-types";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

interface TalentEvaluationContentProps {
  talent: Talent;
}

const TalentEvaluationContent: React.FC<TalentEvaluationContentProps> = ({
  talent,
}) => {
  const status = talent.metadata?.evaluation?.status;
  const error = talent.metadata?.evaluation?.error;

  if (status === TalentEvaluationStatus.PENDING) {
    return (
      <div className="text-gray-500 italic">
        There's no evaluation information for this talent.
      </div>
    );
  }

  if (status === TalentEvaluationStatus.IN_PROGRESS) {
    return (
      <div className="flex items-center gap-2 text-primary">
        <div>
          <GenericSpinner className="size-4" />
        </div>
        We are running the evaluation for this talent. Please wait for a few
        minutes.
      </div>
    );
  }

  if (status === TalentEvaluationStatus.FAILED) {
    return (
      <div className="text-error rounded-md inline-block mt-2 text-xs font-medium bg-red-50 p-2">
        <AlertTriangle className="inline-block mr-1" size={14} />
        Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <OverallScores
          totalScore={talent.result?.score}
          assessmentScore={talent.result?.assessmentScore}
          resumeScore={talent.result?.resumeScore}
        />
        <EvaluationDetails
          evaluatedAt={talent.metadata?.evaluation?.evaluatedAt}
          totalTokens={talent.metadata?.evaluation?.totalTokens}
          cost={talent.metadata?.evaluation?.cost}
        />
      </div>

      {talent.result?.assessmentResult && (
        <AssessmentResults sections={talent.result.assessmentResult.sections} />
      )}

      {talent.result?.resumeResult && (
        <ResumeCompetencies
          competencies={talent.result.resumeResult.competencies}
        />
      )}
    </div>
  );
};

export default TalentEvaluationContent;
