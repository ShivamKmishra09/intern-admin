import { FeedbackType } from "@/constraints/enums/core-enums";

export const getFeedbackTypeColor = (type: FeedbackType) => {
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

export const getFeedbackTypeLabel = (type: FeedbackType) => {
  switch (type) {
    case FeedbackType.SELF:
      return "Self";
    case FeedbackType.PEER_TO_PEER:
      return "Peer Feedback";
    case FeedbackType.MANAGER_TO_PEER:
      return "Individual Feedback";
    case FeedbackType.MANAGER_TO_TEAM:
      return "Team Feedback";
    default:
      return "Unknown";
  }
};

export const getRecognitionLabel = (value: string) => {
  switch (value) {
    case "wow":
      return "WOW!";
    case "kudos":
      return "KUDOS!";
    case "na":
      return "Not Applicable";
    default:
      return value;
  }
};
