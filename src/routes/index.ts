const routes = {
  home: {
    path: "/",
    generate: () => "/",
  },
  signup: {
    path: "/signup",
    generate: () => "/signup",
  },
  signin: {
    path: "/signin",
    generate: () => "/signin",
  },
  forgotPassword: {
    path: "/forgot-password",
    generate: () => "/forgot-password",
  },
  dashboard: {
    path: "/dashboard",
    generate: () => "/dashboard",
  },
  activityTracker: {
    path: "/activity-tracker",
    generate: () => "/activity-tracker",
  },
  projects: {
    path: "/projects",
    generate: () => "/projects",
  },
  projectDetails: {
    path: "/projects/:projectId",
    generate: (projectId: string) => `/projects/${projectId}`,
  },
  projectDetailsTab: {
    path: "/projects/:projectId/:tabId",
    generate: (projectId: string, tabId: string) =>
      `/projects/${projectId}/${tabId}`,
  },
  projectTeamMember: {
    path: "/projects/:projectId/team/:memberId",
    generate: (projectId: string, memberId: string) =>
      `/projects/${projectId}/team/${memberId}`,
  },
  projectMilestoneFeedback: {
    path: "/projects/:projectId/milestones/:milestoneId/feedback",
    generate: (projectId: string, milestoneId: string) =>
      `/projects/${projectId}/milestones/${milestoneId}/feedback`,
  },
  app_users: {
    path: "/app/users",
    generate: () => "/app/users",
  },
  tenant_users: {
    path: "/tenant/users",
    generate: () => "/tenant/users",
  },
  roles: {
    path: "/app/users/roles",
    generate: () => "/app/users/roles",
  },
  invitations: {
    path: "/app/users/invitations",
    generate: () => "/app/users/invitations",
  },
  editProfile: {
    path: "/edit-profile",
    generate: () => "/edit-profile",
  },
  sandbox: {
    path: "/sandbox",
    generate: () => "/sandbox",
  },
  tenants: {
    path: "/tenants",
    generate: () => "/tenants",
  },
  tpmWorkflows: {
    path: "/sandbox/talent-project-matching",
    generate: () => "/sandbox/talent-project-matching",
  },
  createTpmWorkflow: {
    path: "/sandbox/talent-project-matching/create",
    generate: () => "/sandbox/talent-project-matching/create",
  },
  tpmWorkflowDetails: {
    path: "/sandbox/talent-project-matching/:workflowId",
    generate: (workflowId: string) =>
      `/sandbox/talent-project-matching/${workflowId}`,
  },
  notFound: { path: "*" },
};

export default routes;
