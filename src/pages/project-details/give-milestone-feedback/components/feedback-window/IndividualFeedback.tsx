import MatrixElements from "./MatrixElements";
import {
  FeedbackType,
  FeedbackSkeletonItemType,
} from "@/constraints/enums/core-enums";
import {
  Table,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FeedbackData } from "@/constraints/types/milestone-insights-types";

interface IndividualFeedbackProps {
  individualFeedback: FeedbackData[];
  teamList: {
    id: string;
    name: string;
  }[];
}

const IndividualFeedback = ({
  individualFeedback,
  teamList,
}: IndividualFeedbackProps) => {
  const { headers } = MatrixElements({
    feedbackType: FeedbackType.MANAGER_TO_PEER,
  });

  const individualFeedbackMatrix = individualFeedback.map((item) => {
    const recognition = item.feedbackResult.find(
      (feedback) => feedback.id === "recognition"
    );
    let competencies = "";
    recognition?.competencies?.forEach((competency) => {
      competencies += competency.name + ", ";
    });
    let row = [];
    row.push({
      id: item.receiver.id,
      value:
        teamList.find((member) => member.id === item.receiver.id)?.name || "",
      comment: "",
    });
    headers.forEach((header) => {
      const feedbackItem = item.feedbackResult.find(
        (feedback) => feedback.id === header.identifier
      );
      if (header.identifier === "competency") {
        row.push({
          id: header.identifier,
          value: competencies,
          comment: "",
        });
      } else if (
        feedbackItem?.info?.type === FeedbackSkeletonItemType.AREA_CHECKBOX
      ) {
        let value = "";
        feedbackItem?.value.forEach((value: string) => {
          value += value + ", ";
        });
        row.push({
          id: header.identifier,
          value: value,
          comment: feedbackItem?.comment,
        });
      } else {
        row.push({
          id: header.identifier,
          value: feedbackItem?.value,
          comment: feedbackItem?.comment,
        });
      }
    });
    return row;
  });
  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <h3 className="text-md font-semibold text-gray-800 mb-2">
        Individual Feedback
      </h3>
      <Table className="border-gray-300 border-1 rounded-lg mb-2 table-auto w-full">
        <TableBody key="body">
          <TableRow className="border-gray-300 border-1 rounded-lg bg-gray-200">
            <TableHead key="name" className="text-center">
              Name
            </TableHead>
            {headers.map((header) => (
              <TableHead key={header.identifier} className="text-center">
                {header.value}
              </TableHead>
            ))}
          </TableRow>
          {individualFeedbackMatrix.map((row) => (
            <TableRow>
              {row.map((cell) => (
                <TableCell key={cell.id} className="text-center text-xs">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p className="whitespace-pre-wrap">{cell.value}</p>
                      </TooltipTrigger>
                      {cell.comment && (
                        <TooltipContent>
                          <p>{cell.comment}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default IndividualFeedback;
