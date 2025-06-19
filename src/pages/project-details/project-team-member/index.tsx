import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import { ChevronLeft } from "react-feather";
import { useNavigate, useParams } from "react-router-dom";
import { Accordion } from "@/components/ui/accordion";
import { TalentProfileHeader } from "@trumio/trumio-design-system";
import TaskPlanner from "./components/task/TaskPlanner";
import MeetingAttendance from "./components/meeting-attendance/MeetingAttendance";
import { useEffect, useState } from "react";
import { getProjectTeamMemberDetailsService } from "@/services/project-service";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { addQueryParams } from "@/utils/miscellaneous-utils";
import { useCoreStore } from "@/stores/core-store";
import ProjectTeamMemberLoader from "./Loader";
import { ProjectTeamMemberDetails } from "@/constraints/types/project-details-types";
import DevelopmentQuality from "./components/development-quality/DevelopmentQuality";

const ProjectTeamMember = () => {
  const navigate = useNavigate();
  const { projectId, memberId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [teamMemberDetails, setTeamMemberDetails] =
    useState<ProjectTeamMemberDetails | null>(null);

  const backToProjectTeam = () => {
    if (!projectId || !memberId)
      throw new Error("Project ID is required to view project team");
    navigate(routes.projectDetailsTab.generate(projectId, "team"));
  };

  useEffect(() => {
    fetchTeamMemberDetails();
  }, [projectId, memberId]);

  const fetchTeamMemberDetails = async () => {
    if (!projectId)
      throw new Error("Project ID is required to view project team");
    if (!memberId)
      throw new Error("Member ID is required to view project team");
    setIsLoading(true);
    try {
      const response = await getProjectTeamMemberDetailsService(
        projectId,
        memberId
      );
      setTeamMemberDetails(response || null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  const blobSasTokenParams = useCoreStore(
    (state) => state.blobTenantSasTokenParams
  );
  const imageUriAdjustedForSasToken = teamMemberDetails?.imageUri
    ? addQueryParams(teamMemberDetails?.imageUri, blobSasTokenParams)
    : "";

  return isLoading ? (
    <div className="pt-12">
      <ProjectTeamMemberLoader />
    </div>
  ) : (
    <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
      <div className="py-12 flex flex-col gap-12 w-full max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-grey-heading">
              {teamMemberDetails?.projectName}
            </h1>
            <p className="text-gray-600">Project ID: {projectId}</p>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <TextButton
              text="Back to Team"
              icon={<ChevronLeft size={16} />}
              onClick={backToProjectTeam}
            />
          </div>
          <div>
            <TalentProfileHeader
              name={teamMemberDetails?.name || "Unknown Name"}
              email={teamMemberDetails?.email || "Unknown Email"}
              imageUri={imageUriAdjustedForSasToken || ""}
              role={teamMemberDetails?.roleName || "No Role"}
              dateAdded={
                teamMemberDetails?.createdAt
                  ? formatEpochToHumanReadable(teamMemberDetails?.createdAt)
                  : ""
              }
            />
          </div>
          <h1 className="text-2xl font-bold text-grey mt-2">
            Talent Progress Card
          </h1>
          {/* <FeedbackList /> */}
          {/* Task Planner and Attendance below feedbacks */}
          <Accordion type="single" collapsible className="space-y-4 w-full">
            <DevelopmentQuality
              projectId={projectId || ""}
              userId={memberId || ""}
            />
            <TaskPlanner projectId={projectId || ""} userId={memberId || ""} />
            <MeetingAttendance
              projectId={projectId || ""}
              userId={memberId || ""}
            />
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default ProjectTeamMember;
