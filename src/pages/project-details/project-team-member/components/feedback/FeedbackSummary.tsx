import { Badge } from "@/components/ui/badge";
import { Feedback } from "@/constraints/types/project-types";
import { ThumbsUp, Award } from "lucide-react";
import { getFeedbackTypeColor } from "@/static/content/feedback-content";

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
