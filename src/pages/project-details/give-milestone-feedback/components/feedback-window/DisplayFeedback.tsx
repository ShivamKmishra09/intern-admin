import React, { useEffect, useState } from "react";
import { FeedbackData } from "@/constraints/types/milestone-insights-types";
import { TeamMember } from "@/constraints/types/project-types";
import IndividualFeedback from "./IndividualFeedback";
import TeamFeedback from "./TeamFeedback";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { getProjectTeamService } from "@/services/project-service";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";

interface FeedbackDisplayProps {
  feedbackData: FeedbackData[];
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedbackData }) => {
  const [isLoadingTeamMembers, setIsLoadingTeamMembers] = useState(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const { projectId } = useParams();
  useEffect(() => {
    const loadTeamMembers = async () => {
      try {
        setIsLoadingTeamMembers(true);
        if (!projectId) return [];
        const res = await getProjectTeamService(projectId);
        setTeamMembers(res ?? []);
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Error fetching team members");
        setTeamMembers([]);
      } finally {
        setIsLoadingTeamMembers(false);
      }
    };
    loadTeamMembers();
  }, [projectId]);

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
  const teamFeedback = feedbackData.find((item) =>
    item.feedbackResult.some((result) => result.id === "topLeaders")
  );
  const individualFeedback = feedbackData.filter(
    (item) => item.id !== teamFeedback?.id
  );

  return (
    <div className="flex flex-col gap-4">
      {isLoadingTeamMembers ? (
        <div className="flex justify-center items-center h-full">
          <Loader2 className="w-4 h-4 animate-spin" />
        </div>
      ) : (
        <>
          <IndividualFeedback
            individualFeedback={individualFeedback}
            teamList={teamList}
          />
          <TeamFeedback teamFeedback={teamFeedback as FeedbackData} />
        </>
      )}
    </div>
  );
};

export default FeedbackDisplay;
