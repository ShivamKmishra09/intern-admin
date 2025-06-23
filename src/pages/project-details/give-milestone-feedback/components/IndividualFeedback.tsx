import { MatrixCell } from "@/constraints/types/form-types";
import ExcelGrid from "@/components/common/form/ExcelGrid";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { firstColumn } from "@/mocks/meeting-feedback";
import MatrixElements from "./MatrixElements";
import { FeedbackType } from "@/constraints/enums/core-enums";

interface IndividualFeedbackProps {
  ratingMatrix: MatrixCell[][];
  setRatingMatrix: (matrix: MatrixCell[][]) => void;
}

const IndividualFeedback = ({
  ratingMatrix,
  setRatingMatrix,
}: IndividualFeedbackProps) => {
  const handleSubmit = () => {
    console.log("Rating Matrix:", ratingMatrix);
  };

  const { headers } = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_PEER,
  });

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
      <div className="flex justify-end mt-4">
        <PrimaryButton onClick={handleSubmit}>Submit Feedback</PrimaryButton>
      </div>
    </div>
  );
};

export default IndividualFeedback;
