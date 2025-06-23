import { FeedbackProgress } from "@/constraints/types/milestone-insights-types";
import { FeedbackType } from "@/constraints/enums/core-enums";
import { useState } from "react";
import {
  MatrixCell,
  DropdownOption,
  CellProps,
} from "@/constraints/types/form-types";
import IndividualFeedback from "./IndividualFeedback";
import TeamFeedback from "./TeamFeedback";
import { firstColumn, teamColumns } from "@/mocks/meeting-feedback";
import MatrixElements from "./MatrixElements";

const FeedbackItem = ({ feedback }: { feedback: FeedbackProgress }) => {
  const initializeMatrix = (
    firstColumn: CellProps[],
    headers: CellProps[]
  ): MatrixCell[][] => {
    return firstColumn.map((row) =>
      headers.map((col) => ({
        value: "",
        rowId: row.identifier,
        colId: col.identifier,
      }))
    );
  };
  const { headers } = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_PEER,
  });

  const [ratingMatrix, setRatingMatrix] = useState<MatrixCell[][]>(() =>
    initializeMatrix(firstColumn, headers)
  );

  const initializeTeamMatrix = (rows: CellProps[], cols: CellProps[]) =>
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
  const [topLeaders, setTopLeaders] = useState<DropdownOption[]>([]);
  const [qualitativeFeedback, setQualitativeFeedback] = useState("");

  const getFeedbackComponent = (feedbackType: FeedbackType) => {
    switch (feedbackType) {
      case FeedbackType.MANAGER_TO_PEER:
        return (
          <IndividualFeedback
            ratingMatrix={ratingMatrix}
            setRatingMatrix={setRatingMatrix}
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

  return getFeedbackComponent(feedback.type);
};

export default FeedbackItem;
