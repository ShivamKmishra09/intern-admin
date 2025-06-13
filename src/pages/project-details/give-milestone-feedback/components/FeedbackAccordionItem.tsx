import { FeedbackProgress } from "@/constraints/types/project-details-types";
import { FeedbackType } from "@/constraints/enums/core-enums";
import ExcelGrid from "@/components/common/form/ExcelGrid";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CheckCircle } from "lucide-react";
import { getFeedbackTypeLabel } from "@/static/content/feedback-content";
import { useState } from "react";
import { MatrixCell } from "@/constraints/types/form-types";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";

const FeedbackAccordionItem = ({
  feedback,
}: {
  feedback: FeedbackProgress;
}) => {
  const headers = [
    {
      value: "Communication",
      identifier: "h1",
      backgroundColor: "#28C76F1F",
      color: "#28C76F",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Collaboration",
      identifier: "h2",
      backgroundColor: "#23DFEB1F",
      color: "#23DFEB",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Leadership",
      identifier: "h3",
      backgroundColor: "#0185E41F",
      color: "#0185E4",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Effectiveness",
      identifier: "h4",
      backgroundColor: "#FFD9661F",
      color: "#FFD966",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Problem Solving",
      identifier: "h5",
      backgroundColor: "#7367F01F",
      color: "#7367F0",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Innovation",
      identifier: "h6",
      backgroundColor: "#28C76F1F",
      color: "#28C76F",
      inputConfig: {
        type: "number" as const,
        min: 1,
        max: 5,
      },
    },
    {
      value: "Improvement",
      identifier: "h7",
      backgroundColor: "#0DA8B21F",
      color: "#0DA8B2",
      inputConfig: {
        type: "dropdown" as const,
        options: [
          { label: "Excellent", value: "excellent" },
          { label: "Good", value: "good" },
          { label: "Needs Improvement", value: "needs_improvement" },
        ],
        placeholder: "Area of Development",
        isMultiSelect: true,
      },
    },
    {
      value: "Recognition",
      identifier: "h8",
      backgroundColor: "#584CDB1F",
      color: "#584CDB",
      inputConfig: {
        type: "dropdown" as const,
        options: [
          { label: "Wow", value: "wow" },
          { label: "Not Applicable", value: "na" },
        ],
        placeholder: "Select recognition",
      },
    },
    {
      value: "Competency",
      identifier: "h9",
      backgroundColor: "#FF57331F",
      color: "#FF5733",
      inputConfig: {
        type: "dropdown" as const,
        options: [
          { label: "Communication", value: "communication" },
          { label: "Collaboration", value: "collaboration" },
          { label: "Leadership", value: "leadership" },
          { label: "Effectiveness", value: "effectiveness" },
          { label: "Problem Solving", value: "problem_solving" },
          { label: "Innovation", value: "innovation" },
          { label: "Improvement", value: "improvement" },
        ],
        placeholder: "Select competency",
        isMultiSelect: true,
      },
    },
  ];

  const firstColumn = [
    { value: "Aaryan", identifier: "r1" },
    { value: "Abinaya", identifier: "r2" },
    { value: "Alaikya", identifier: "r3" },
  ];

  const initializeMatrix = (
    firstColumn: any[],
    headers: any[]
  ): MatrixCell[][] => {
    return firstColumn.map((row) =>
      headers.map((col) => ({
        value: "",
        rowId: row.identifier,
        colId: col.identifier,
      }))
    );
  };

  const [ratingMatrix, setRatingMatrix] = useState<MatrixCell[][]>(() =>
    initializeMatrix(firstColumn, headers)
  );
  const [commentMatrix, setCommentMatrix] = useState<MatrixCell[][]>(() =>
    initializeMatrix(firstColumn, headers)
  );

  const getFeedbackComponent = (feedbackType: FeedbackType) => {
    switch (feedbackType) {
      case FeedbackType.MANAGER_TO_PEER:
        return <IndividualFeedback />;
      case FeedbackType.MANAGER_TO_TEAM:
        return <TeamFeedback />;
    }
  };

  const IndividualFeedback = () => {
    const handleSubmit = () => {
      console.log("Rating Matrix:", ratingMatrix);
      console.log("Comment Matrix:", commentMatrix);
    };

    return (
      <div className="flex flex-col gap-8 py-4 px-6 w-full">
        <div className="flex flex-col gap-2">
          <div className="text-lg font-bold text-grey-heading">Ratings</div>
          <ExcelGrid
            headers={headers}
            firstColumn={firstColumn}
            matrix={ratingMatrix}
            onChange={setRatingMatrix}
            inputConfig
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-lg font-bold text-grey-heading">Comments</div>
          <ExcelGrid
            headers={headers}
            firstColumn={firstColumn}
            matrix={commentMatrix}
            onChange={setCommentMatrix}
          />
        </div>
        <div className="flex justify-end mt-4">
          <PrimaryButton onClick={handleSubmit}>Submit Feedback</PrimaryButton>
        </div>
      </div>
    );
  };

  const TeamFeedback = () => {
    return (
      <div>
        <h1>Team Feedback</h1>
      </div>
    );
  };
  return (
    <AccordionItem
      value={feedback.type}
      className="border-0 bg-white rounded-lg shadow-sm w-full"
    >
      <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-lg text-grey-heading font-bold">
              {getFeedbackTypeLabel(feedback.type)}
            </span>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>{getFeedbackComponent(feedback.type)}</AccordionContent>
    </AccordionItem>
  );
};
export default FeedbackAccordionItem;
