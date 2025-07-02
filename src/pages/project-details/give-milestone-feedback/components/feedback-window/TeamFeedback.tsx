import {
  Table,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { FeedbackData } from "@/constraints/types/milestone-insights-types";

interface TeamFeedbackProps {
  teamFeedback: FeedbackData;
}
interface TeamMember {
  first_name: string;
  last_name: string;
}
const TeamFeedback = ({ teamFeedback }: TeamFeedbackProps) => {
  const topLeaders = teamFeedback.feedbackResult.find(
    (feedback) => feedback.id === "topLeaders"
  )?.value;
  const qualitativeFeedback = teamFeedback.feedbackResult.find(
    (feedback) => feedback.id === "qualitativeFeedback-Comment"
  )?.value;
  const teamFeedbackMatrix = teamFeedback.feedbackResult
    .map((item) => {
      if (item.id === "topLeaders") {
        return;
      }
      if (item.id === "qualitativeFeedback-Comment") {
        return;
      }
      return {
        id: item.id,
        value: item.value,
        comment: item.comment,
        name: item?.info?.tag?.text,
      };
    })
    .filter((item) => item !== undefined);
  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <h3 className="text-md font-semibold text-gray-800 mb-2">
        Team Feedback
      </h3>
      <Table className="text-sm border-gray-300 border-1 rounded-lg mb-2">
        <TableBody>
          <TableRow className="border-gray-300 border-1 rounded-lg bg-gray-200">
            <TableHead key="competency">Competency</TableHead>
            <TableHead key="rating">Rating</TableHead>
            <TableHead key="comment">Comment</TableHead>
          </TableRow>
          {teamFeedbackMatrix.map((row) => (
            <TableRow key={row.id}>
              <TableCell key={row.name} className="text-xs w-48">
                {row.name}
              </TableCell>
              <TableCell key={row.value} className="text-xs w-48">
                {row.value}
              </TableCell>
              <TableCell
                key={row.comment}
                className="text-xs whitespace-pre-wrap"
              >
                {row.comment}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex flex-row gap-5">
        <h4 className="text-sm font-semibold text-gray-800 mb-2">
          Top Leaders
        </h4>
        <div className="flex flex-row gap-4">
          {topLeaders?.map((leader: TeamMember) => (
            <div className=" text-sm">
              <p className="text-gray-800 bg-gray-200 p-1 rounded-md">
                {leader.first_name} {leader.last_name}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-row gap-5">
        <h4 className="text-sm font-semibold text-gray-800 mb-2">
          Qualitative Feedback
        </h4>
        <p className="text-sm">{qualitativeFeedback}</p>
      </div>
    </div>
  );
};

export default TeamFeedback;
