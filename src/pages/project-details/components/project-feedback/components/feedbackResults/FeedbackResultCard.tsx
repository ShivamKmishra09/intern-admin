import React from "react";
import { ParsedFeedbackItem } from "@/constraints/types/project-details-types";
import FeedbackQuestionTag from "../FeedbackQuestionTag";
import classNames from "classnames";

interface FeedbackResultCardProps {
  result: ParsedFeedbackItem;
}

const FeedbackResultCard: React.FC<FeedbackResultCardProps> = ({ result }) => {
  const { info, value, comment } = result;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      {info?.tag?.text && <FeedbackQuestionTag competency={info?.tag} />}
      {/* Question */}
      <div className="font-medium text-gray-800 mb-2">{info?.title}</div>
      {/* Rating Row */}
      <div className="w-full max-w-3xl">
        <div className="flex justify-between gap-4 mb-1">
          {info?.rateValues?.map((rate) => (
            <div
              key={rate.value}
              className={classNames(
                "w-10 h-10 rounded border text-sm font-semibold transition items-center flex justify-center cursor-pointer",
                {
                  "bg-blue-500 text-white": value === rate.value,
                  "bg-white border-gray-200 text-gray-700":
                    value !== rate.value,
                }
              )}
            >
              {rate.text}
            </div>
          ))}
        </div>
        {/* Rate Descriptions */}
        <div className="flex justify-between text-xs text-gray-500 mb-2 w-full">
          <span className="text-xs text-gray-400 text-left">
            {info?.minRateDescription}
          </span>
          <span className="text-xs text-gray-400 text-right">
            {info?.maxRateDescription}
          </span>
        </div>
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

export default FeedbackResultCard;
