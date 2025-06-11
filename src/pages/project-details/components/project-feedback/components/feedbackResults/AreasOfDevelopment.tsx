import React from "react";
import { ParsedFeedbackItem } from "@/constraints/types/project-details-types";

interface AreasOfDevelopmentListProps {
  feedback: ParsedFeedbackItem;
}

const AreasOfDevelopmentList: React.FC<AreasOfDevelopmentListProps> = ({
  feedback,
}) => {
  const { info, value } = feedback;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
        style={{
          color: info?.tag?.color,
          backgroundColor: info?.tag?.backgroundColor,
          border: `1px solid ${info?.tag?.color}`,
        }}
      >
        {info?.tag?.text}
      </div>
      {/* Title */}
      <div className="font-medium text-gray-800 mb-2">{info?.title}</div>
      {/* Selected Areas */}
      <div className="flex flex-col gap-2">
        {value.map((choice: string) => (
          <div
            key={choice}
            className="rounded border border-gray-200 p-2 text-gray-800 width-full max-w-xl"
          >
            {choice}
          </div>
        ))}
      </div>
      {/* Comment */}
      {feedback?.comment && (
        <div className="p-2 border border-gray-200 rounded text-gray-700 w-full max-w-3xl">
          {feedback?.comment}
        </div>
      )}
    </div>
  );
};

export default AreasOfDevelopmentList;
