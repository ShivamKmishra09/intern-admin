import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProject, parseProjectTeam } from "@/utils/parsing-utils";

export const getprojectDetailService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProject.replace(":projectId", projectId),
      config
    );
    // console.log(response.data)
    return parseProject(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project details"
    );
  }
};

export const getProjectTeamService = async (projectId: string) => {
  try {
    const response = await axios.get(
      routes.flexAdmin.team.projectTeam.replace(":projectId", projectId)
    );
    return parseProjectTeam(response.data.data.members);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project team"
    );
  }
};
