import routes from ".";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { createElement } from "react";

// Page Imports
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/signup";
import Signin from "@/pages/signin";
import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import ProjectDetails from "@/pages/project-details";
import Users from "@/pages/users";
import EditProfile from "@/pages/edit-profile";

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
    path: routes.editProfile.path,
    element: createElement(EditProfile),
  },
  {
    path: routes.users.path,
    element: createElement(Users),
  },
  {
    path: routes.notFound.path,
    element: createElement(NotFound),
  },
]);

export default router;
