import { DropdownOption } from "@/constraints/types/form-types";
import { MatrixCell } from "@/constraints/types/form-types";
import ExcelGrid from "@/components/common/form/ExcelGrid";
import { Dropdown } from "@trumio/trumio-design-system";
import Textarea from "@/components/ui/textarea";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { leaderOptions, teamColumns } from "@/mocks/meeting-feedback";
import MatrixElements from "./MatrixElements";
import { FeedbackType } from "@/constraints/enums/core-enums";

interface TeamFeedbackProps {
  teamMatrix: MatrixCell[][];
  setTeamMatrix: (matrix: MatrixCell[][]) => void;
  topLeaders: DropdownOption[];
  setTopLeaders: (leaders: DropdownOption[]) => void;
  qualitativeFeedback: string;
  setQualitativeFeedback: (feedback: string) => void;
}

const TeamFeedback = ({
  teamMatrix,
  setTeamMatrix,
  topLeaders,
  setTopLeaders,
  qualitativeFeedback,
  setQualitativeFeedback,
}: TeamFeedbackProps) => {
  const handleTeamSubmit = () => {
    console.log("Team Matrix:", teamMatrix);
    console.log(
      "Top Leaders:",
      topLeaders.map((l) => l.value)
    );
    console.log("Qualitative Feedback:", qualitativeFeedback);
  };

  const headers = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_TEAM,
  }).headers;
  return (
    <div className="flex flex-col gap-8 py-4 px-6 w-full">
      <div className="flex flex-col gap-2">
        <div className="text-lg font-bold text-grey-heading">Team Feedback</div>
        <ExcelGrid
          headers={teamColumns}
          firstColumn={headers}
          matrix={teamMatrix}
          onChange={setTeamMatrix}
          inputConfig
        />
      </div>
      <div className="flex flex-row gap-4 mt-4">
        <div>
          <div className="font-semibold mb-1">Top Leaders</div>
          <Dropdown
            label=""
            options={leaderOptions}
            multi
            placeholder="Select top leaders"
            onChange={(selected) =>
              setTopLeaders((selected as DropdownOption[]) || [])
            }
            selected={topLeaders}
          />
        </div>
        <div className="w-full">
          <div className="font-semibold mb-1">Qualitative Feedback</div>
          <Textarea
            id="qualitative-feedback"
            placeholder="Write qualitative feedback..."
            value={qualitativeFeedback}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setQualitativeFeedback(e.target.value)
            }
          />
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <PrimaryButton onClick={handleTeamSubmit}>
          Submit Feedback
        </PrimaryButton>
      </div>
    </div>
  );
};

export default TeamFeedback;
