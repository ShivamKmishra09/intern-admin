import React from "react";

interface Competency {
  name: string;
  abbreviation: string;
  colorCode: string;
  id: string;
}

interface Tag {
  text: string;
  color: string;
  backgroundColor: string;
}

interface CompetencyChoice {
  text: string;
  value: string;
}

interface Info {
  title: string;
  tag: Tag;
  competency: { choices: Competency[] };
  commentText: string;
  choices?: CompetencyChoice[];
}

interface RecognitionFeedback {
  id: string;
  info: Info;
  competencies: Competency[];
  comment?: string;
  value: string;
}

interface RecognitionFeedbackCardProps {
  feedback: RecognitionFeedback;
}

const RecognitionFeedbackCard: React.FC<RecognitionFeedbackCardProps> = ({
  feedback,
}) => {
  const { info, competencies, comment, value } = feedback;

  // For demo, show all competencies as selected (like in your screenshot)
  const selectedCompetencies = info.competency.choices.filter((choice) =>
    competencies.some((comp) => comp.id === choice.id)
  );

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
      <div className="flex flex-row gap-5 items-center mb-4">
        {/* Title */}
        <div className="font-medium text-gray-800">{info.title}</div>
        {/* Value */}
        <span className="rounded border border-blue-500 bg-blue-200 p-1 text-blue-500">
          {info?.choices?.find((choice) => choice.value === value)?.text}
        </span>
      </div>
      {/* Competency Badges */}
      <div className="flex flex-wrap gap-3 mb-2">
        {selectedCompetencies.map((comp) => (
          <span
            key={comp.id}
            className="px-3 py-1 rounded-full text-sm font-semibold"
            style={{
              backgroundColor: comp.colorCode + "1F", // light background
              color: comp.colorCode,
            }}
          >
            {comp.name.replace(" and Teamwork", "")}
          </span>
        ))}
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

export default RecognitionFeedbackCard;
