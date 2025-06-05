import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import { ChevronLeft } from "react-feather";
import { useNavigate, useParams } from "react-router-dom";

const ProjectTeamMember = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const backToProjectTeam = () => {
    if (!projectId)
      throw new Error("Project ID is required to view project team");
    navigate(routes.projectDetails.generate(projectId));
  };

  return (
    <div className="py-8 flex flex-col gap-4 w-full max-w-screen-xl mx-auto">
      <div></div>
      <div>
        <TextButton
          text="Back to Team"
          icon={<ChevronLeft size={16} />}
          onClick={backToProjectTeam}
        />
      </div>
      <div></div>
    </div>
  );
};

export default ProjectTeamMember;
