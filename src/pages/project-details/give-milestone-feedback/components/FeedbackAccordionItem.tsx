import { FeedbackProgress } from "@/constraints/types/project-details-types";
import { FeedbackType } from "@/constraints/enums/core-enums";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CheckCircle } from "lucide-react";
import { getFeedbackTypeLabel } from "@/static/content/feedback-content";
import { useState } from "react";
import { MatrixCell, Option_2 } from "@/constraints/types/form-types";
import IndividualFeedback from "./IndividualFeedback";
import TeamFeedback from "./TeamFeedback";
import { firstColumn, teamColumns } from "@/mocks/meeting-feedback";
import MatrixElements from "./MatrixElements";

const FeedbackAccordionItem = ({
  feedback,
}: {
  feedback: FeedbackProgress;
}) => {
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
  const { headers, commentsHeaders } = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_PEER,
  });

  const [ratingMatrix, setRatingMatrix] = useState<MatrixCell[][]>(() =>
    initializeMatrix(firstColumn, headers)
  );
  const [commentMatrix, setCommentMatrix] = useState<MatrixCell[][]>(() =>
    initializeMatrix(firstColumn, commentsHeaders)
  );

  const initializeTeamMatrix = (rows: any[], cols: any[]) =>
    rows.map((row) =>
      cols.map((col) => ({
        value: "",
        rowId: row.identifier,
        colId: col.identifier,
      }))
    );
  const teamHeaders = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_TEAM,
  }).headers;
  const [teamMatrix, setTeamMatrix] = useState<MatrixCell[][]>(() =>
    initializeTeamMatrix(teamHeaders, teamColumns)
  );
  const [topLeaders, setTopLeaders] = useState<Option_2[]>([]);
  const [qualitativeFeedback, setQualitativeFeedback] = useState("");

  const getFeedbackComponent = (feedbackType: FeedbackType) => {
    switch (feedbackType) {
      case FeedbackType.MANAGER_TO_PEER:
        return (
          <IndividualFeedback
            ratingMatrix={ratingMatrix}
            setRatingMatrix={setRatingMatrix}
            commentMatrix={commentMatrix}
            setCommentMatrix={setCommentMatrix}
          />
        );
      case FeedbackType.MANAGER_TO_TEAM:
        return (
          <TeamFeedback
            teamMatrix={teamMatrix}
            setTeamMatrix={setTeamMatrix}
            topLeaders={topLeaders}
            setTopLeaders={setTopLeaders}
            qualitativeFeedback={qualitativeFeedback}
            setQualitativeFeedback={setQualitativeFeedback}
          />
        );
    }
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
