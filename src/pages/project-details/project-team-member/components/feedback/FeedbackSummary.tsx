import { Badge } from "@/components/ui/badge";
import { FeedbackType } from "@/constraints/enums/core-enums";
import { Feedback } from "@/constraints/types/project-types";
import { ThumbsUp, Award } from "lucide-react";

const getFeedbackTypeColor = (type: FeedbackType) => {
  switch (type) {
    case FeedbackType.SELF:
      return "bg-purple-100 text-purple-800";
    case FeedbackType.PEER_TO_PEER:
      return "bg-blue-100 text-blue-800";
    case FeedbackType.MANAGER_TO_PEER:
      return "bg-green-100 text-green-800";
    case FeedbackType.MANAGER_TO_TEAM:
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const FeedbackSummary = (feedback: Feedback) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between w-full">
    <div className="flex items-center gap-2">
      <Badge className={getFeedbackTypeColor(feedback.type)}>
        {feedback.type.replace(/_/g, " ")}
      </Badge>
      {feedback.isKudos && (
        <Badge className="bg-yellow-100 text-yellow-800">
          <ThumbsUp className="w-3 h-3 mr-1" />
          Kudos
        </Badge>
      )}
      {feedback.isWow && (
        <Badge className="bg-purple-100 text-purple-800">
          <Award className="w-3 h-3 mr-1" />
          Wow
        </Badge>
      )}
    </div>
    <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm text-gray-600">
      <span>
        {feedback.giver.userType === "CLIENT" ? "Client" : "Team Member"}
      </span>
      <span>{new Date(feedback.createdAt).toLocaleDateString()}</span>
      <span>
        Score: <span className="font-semibold">{feedback.overallScore}</span>
      </span>
    </div>
  </div>
);

export default FeedbackSummary;
