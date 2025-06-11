import React from "react";

interface RateValue {
  value: number;
  text: string;
}

interface Tag {
  text: string;
  color: string;
  backgroundColor: string;
}

interface Info {
  title: string;
  minRateDescription: string;
  maxRateDescription: string;
  rateValues: RateValue[];
  displayMode: string;
  tag: Tag;
}

interface FeedbackResult {
  id: string;
  info: Info;
  value: number;
  comment: string;
}

interface FeedbackResultCardProps {
  result: FeedbackResult;
}

const FeedbackResultCard: React.FC<FeedbackResultCardProps> = ({ result }) => {
  const { info, value, comment } = result;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
        style={{
          color: info.tag.color,
          backgroundColor: info.tag.backgroundColor,
          border: `1px solid ${info.tag.color}`,
        }}
      >
        {info.tag.text}
      </div>
      {/* Question */}
      <div className="font-medium text-gray-800 mb-2">{info.title}</div>
      {/* Rating Row */}
      <div className="w-full max-w-xl">
        <div className="flex justify-between gap-4 mb-1">
          {info.rateValues.map((rate) => (
            <div
              key={rate.value}
              className={`w-10 h-10 rounded border text-sm font-semibold transition items-center flex justify-center cursor-pointer
                                ${
                                  value === rate.value
                                    ? "bg-blue-500 text-white"
                                    : "bg-white border-gray-200 text-gray-700"
                                }
                            `}
            >
              {rate.text}
            </div>
          ))}
        </div>
        {/* Rate Descriptions */}
        <div className="flex justify-between text-xs text-gray-500 mb-2 w-full">
          <span className="text-xs text-gray-400 text-left">
            {info.minRateDescription}
          </span>
          <span className="text-xs text-gray-400 text-right">
            {info.maxRateDescription}
          </span>
        </div>
      </div>
      {/* Comment */}
      {comment && (
        <div className="p-2 border border-gray-200 rounded text-gray-700 w-full max-w-xl">
          {comment}
        </div>
      )}
    </div>
  );
};

export default FeedbackResultCard;
