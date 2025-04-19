const routes = {
  home: { path: "/" },
  signup: { path: "/signup" },
  signin: { path: "/signin" },
  dashboard: { path: "/dashboard" },
  projects: { path: "/projects" },
  projectDetails: { path: "/projects/:projectId" },
  notFound: { path: "*" },
};

export default routes;
