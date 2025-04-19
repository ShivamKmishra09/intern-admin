import routes from ".";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { createElement } from "react";

// Page Imports
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/signup";
import Signin from "@/pages/signin";
import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import ProjectDetails from "@/pages/projects/project-details";

// Create router with Layout wrapper for most routes
const router = createBrowserRouter([
  {
    path: routes.home.path,
    element: createElement(Navigate, { to: routes.dashboard.path }),
  },
  {
    path: routes.signup.path,
    element: createElement(Signup),
  },
  {
    path: routes.signin.path,
    element: createElement(Signin),
  },
  {
    path: routes.dashboard.path,
    element: createElement(Dashboard),
  },
  {
    path: routes.projects.path,
    element: createElement(Projects),
  },
  {
    path: routes.projectDetails.path,
    element: createElement(ProjectDetails),
  },
  {
    path: routes.notFound.path,
    element: createElement(NotFound),
  },
]);

export default router;
