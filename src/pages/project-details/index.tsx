import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  // BarChart,
  Users,
  // Code,
  // Video,
  // CheckSquare,
} from "lucide-react";
// import { Project } from "@/constraints/types/project-types";
// import { findProjectById } from "@/mocks/project-mocks";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";
import { useProjectStore } from "@/stores/project-store";
// Import component files
// import ProjectOverview from "./components/project-overview/ProjectOverviewTab";
import ProjectTeam from "./components/project-team/ProjectTeamTab";
// import ProjectCode from "./components/project-code/ProjectCodeTab";
// import MeetingsTab from "./components/project-meetings/ProjectMeetingsTab";
// import ProjectTodos from "./components/project-todos/ProjectTodosTab";

// Tab configuration
const tabItems = [
  // {
  //   id: "overview",
  //   label: "Overview",
  //   description: "Project metrics and status",
  //   icon: BarChart,
  //   component: ProjectOverview,
  // },
  {
    id: "team",
    label: "Team",
    description: "Team members and roles",
    icon: Users,
    component: ProjectTeam,
  },
  // {
  //   id: "todo",
  //   label: "Todo",
  //   description: "Task checklist and progress",
  //   icon: CheckSquare,
  //   component: ProjectTodos,
  // },
  // {
  //   id: "code",
  //   label: "Code",
  //   description: "Pull requests and repositories",
  //   icon: Code,
  //   component: ProjectCode,
  // },
  // {
  //   id: "meetings",
  //   label: "Meetings",
  //   description: "Scrum meetings and discussions",
  //   icon: Video,
  //   component: MeetingsTab,
  // },
];

// Main component
const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  // const [project, setProject] = useState<Project | null>(null);
  // const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const project = useProjectStore((store) => store.project);
  const fetchProject = useProjectStore((store) => store.fetchProjectDetails);
  const loading = useProjectStore((store) => store.isLoading);

  useEffect(() => {
    // Fetch project data
    if (projectId) {
      fetchProject(projectId);
    }
    if (!loading && projectId) console.log(project);
  }, [projectId]);

  // useEffect(() => {
  //   // Fetch project data
  //   if (projectId) {
  //     setLoading(true);
  //     // Simulate API call with mock data
  //     setTimeout(() => {
  //       const projectData = findProjectById(projectId);
  //       setProject(projectData);
  //       setLoading(false);
  //     }, 800);
  //   }
  // }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center mb-6">
            <TextButton
              text="Back to Projects"
              icon={<ArrowLeft size={18} className="text-primary" />}
              onClick={() => navigate("/projects")}
            />
            <Skeleton className="h-8 w-64" />
          </div>

          <div className="space-y-6">
            <Skeleton className="h-[300px] w-full" />
            <Skeleton className="h-[400px] w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <p className="mb-6">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <PrimaryButton onClick={() => navigate("/projects")}>
            <ArrowLeft size={16} className="mr-2" />
            Back to Projects
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-4">
          <TextButton
            text="Back to Projects"
            icon={<ArrowLeft size={18} className="text-primary" />}
            onClick={() => navigate("/projects")}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            <p className="text-gray-600">Project ID: {project.id}</p>
          </div>

          {project.github && project.github.repoUrl ? (
            <SecondaryButton
              onClick={(e) => {
                window.open(
                  `https://github.com/${project.github.repoUrl}`,
                  "_blank"
                );
                e.preventDefault();
              }}
              className="mt-2 md:mt-0"
            >
              <div className="flex items-center">
                <Github size={16} className="mr-2" />
                View on GitHub
                <ExternalLink size={14} className="ml-2" />
              </div>
            </SecondaryButton>
          ) : null}
        </div>

        <Tabs
          value={activeTab}
          className="space-y-6"
          onValueChange={setActiveTab}
        >
          <div className="flex justify-start mb-2">
            <div className="bg-white rounded-lg shadow-sm p-3 border-none">
              <div className="flex flex-row space-x-4">
                {tabItems.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-col items-start px-4 py-3 rounded-md transition-all cursor-pointer ${
                        activeTab === tab.id
                          ? "bg-primary-light text-primary font-medium"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center">
                        <Icon size={18} className="mr-2" />
                        {tab.label}
                      </div>
                      <span className="text-xs text-gray-500 mt-1 pl-6">
                        {tab.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {tabItems.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              className="mt-2 border-none"
            >
              {React.createElement(tab.component, { project })}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectDetails;
