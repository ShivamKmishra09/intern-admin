import { Feedback, Competency } from "@/constraints/types/project-types";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, Award, Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { FeedbackType } from "@/constraints/enums/core-enums";
import { mockTalentData } from "@/mocks/project-mocks";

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

const getMilestoneTitle = (milestoneId: string) => {
  const milestone = mockTalentData.milestones.find((m) => m.id === milestoneId);
  return milestone?.title || "Unknown Milestone";
};

const feedbackCard = (feedback: Feedback) => (
  <div key={feedback.id} className="p-4 bg-gray-50 rounded-lg">
    <div className="flex justify-between items-start mb-3">
      <div>
        <p className="font-semibold">
          {feedback.giver.userType === "CLIENT" ? "Client" : "Team Member"}
        </p>
        <p className="text-sm text-gray-600">
          {new Date(feedback.createdAt).toLocaleDateString()}
        </p>
      </div>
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
    </div>
    <div className="mb-3">
      <Badge className="bg-blue-100 text-blue-800 mb-2">
        {getMilestoneTitle(feedback.milestoneId)}
      </Badge>
      {feedback.recognition && (
        <p className="text-gray-700 mt-2 italic">"{feedback.recognition}"</p>
      )}
      {feedback.qualitativeFeedback && (
        <p className="text-gray-700 mt-2">{feedback.qualitativeFeedback}</p>
      )}
    </div>
    <div className="space-y-3">
      {feedback.competencies.map((competency: Competency, index: number) => (
        <div key={index} className="space-y-1">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium">{competency.name}</p>
            <div className="flex items-center gap-1">
              <Star className="text-yellow-400" size={14} fill="currentColor" />
              <span className="text-sm font-medium">{competency.rating}/5</span>
            </div>
          </div>
          <Progress value={(competency.rating / 5) * 100} className="h-2" />
          {competency.comment && (
            <p className="text-sm text-gray-600 mt-1">{competency.comment}</p>
          )}
        </div>
      ))}
    </div>
    {feedback.areasOfDevelopment && feedback.areasOfDevelopment.length > 0 && (
      <div className="mt-4">
        <p className="text-sm font-medium mb-2">Areas of Development</p>
        <div className="flex flex-wrap gap-2">
          {feedback.areasOfDevelopment.map((area: string, index: number) => (
            <Badge key={index} className="bg-gray-100 text-gray-800">
              {area}
            </Badge>
          ))}
        </div>
      </div>
    )}
  </div>
);

export default feedbackCard;
