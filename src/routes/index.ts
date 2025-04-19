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
  dashboard: {
    path: "/dashboard",
    generate: () => "/dashboard",
  },
  projects: {
    path: "/projects",
    generate: () => "/projects",
  },
  projectDetails: {
    path: "/projects/:projectId",
    generate: (projectId: string) => `/projects/${projectId}`,
  },
  users: {
    path: "/users",
    generate: () => "/users",
  },
  editProfile: {
    path: "/edit-profile",
    generate: () => "/edit-profile",
  },
  sandbox: {
    path: "/sandbox",
    generate: () => "/sandbox",
  },
  notFound: { path: "*" },
};

export default routes;
