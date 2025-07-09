import React from "react";
import { ParsedFeedbackItem } from "@/constraints/types/project-details-types";
import { getRecognitionLabel } from "@/static/content/feedback-content";
import { StatusBadge } from "@trumio/trumio-design-system";
import FeedbackQuestionTag from "../FeedbackQuestionTag";
import CompetencyTag from "@/components/common/badges/CompetencyBadge";

interface RecognitionFeedbackCardProps {
  feedback: ParsedFeedbackItem;
}

const RecognitionFeedbackCard: React.FC<RecognitionFeedbackCardProps> = ({
  feedback,
}) => {
  const { info, competencies, comment, value } = feedback;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      {info?.tag?.text && <FeedbackQuestionTag competency={info?.tag} />}
      <div className="flex flex-row gap-5 items-center mb-4">
        {/* Title */}
        <div className="font-medium text-gray-800">{info?.title}</div>
        {/* Value */}
        <StatusBadge
          type="invitation-sent"
          label={getRecognitionLabel(value)}
        />
      </div>

      {/* Competency Badges */}
      <div className="flex flex-wrap gap-3 mb-2">
        {competencies?.map((comp) => (
          <CompetencyTag competency={comp} />
        ))}
      </div>
      {/* Comment */}
      {comment && (
        <div className="p-2 border border-gray-200 rounded text-gray-700 w-full max-w-3xl">
          {comment}
        </div>
      )}
    </div>
  );
};

export default RecognitionFeedbackCard;
