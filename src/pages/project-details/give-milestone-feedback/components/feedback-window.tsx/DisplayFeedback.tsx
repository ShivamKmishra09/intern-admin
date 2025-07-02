import React from "react";
import { FeedbackData } from "@/constraints/types/milestone-insights-types";
import { TeamMember } from "@/constraints/types/project-types";
import IndividualFeedback from "./IndividualFeedback";
import TeamFeedback from "./TeamFeedback";

interface FeedbackDisplayProps {
  feedbackData: FeedbackData[];
  teamMembers: TeamMember[];
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({
  feedbackData,
  teamMembers,
}) => {
  const teamList = feedbackData.map((item) => {
    const member = teamMembers.find((member) => member.id === item.receiver.id);
    if (!member) {
      return {
        id: "",
        name: "",
      };
    }
    return {
      id: member?.id,
      name: member?.firstName + " " + member?.lastName,
    };
  });
  const teamFeedback = feedbackData[feedbackData.length - 1];
  const individualFeedback = feedbackData.slice(0, -1);

  return (
    <div className="flex flex-col gap-4">
      <IndividualFeedback
        individualFeedback={individualFeedback}
        teamList={teamList}
      />
      <TeamFeedback teamFeedback={teamFeedback} />
    </div>
  );
};

export default FeedbackDisplay;
