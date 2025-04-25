import routes from ".";
import { createBrowserRouter, Navigate, RouteObject } from "react-router-dom";
import { createElement, ComponentType, ReactElement } from "react";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";

// Page Imports
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/signup";
import Signin from "@/pages/signin";
import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import ProjectDetails from "@/pages/project-details";
import Users from "@/pages/users";
import EditProfile from "@/pages/edit-profile";
import Sandbox from "@/pages/sandbox";
import { UserRole, ApplicationContext } from "@/constraints/enums/core-enums";
import Tenants from "@/pages/tenants";
import TalentProjectMatching from "@/pages/talent-project-matching";

// Define route configuration type
interface RouteConfig {
  path: string;
  element: ComponentType<any> | typeof Navigate;
  props?: Record<string, any>;
  allowedPermissions?: string[];
  allowedContexts?: ApplicationContext[];
}

// Define routes configuration
const routesConfig: RouteConfig[] = [
  {
    path: routes.home.path,
    element: Navigate,
    props: { to: routes.dashboard.path },
  },
  {
    path: routes.signup.path,
    element: Signup,
  },
  {
    path: routes.signin.path,
    element: Signin,
  },
  {
    path: routes.dashboard.path,
    element: Dashboard,
    allowedPermissions: ["pages.dashboard.view"],
  },
  {
    path: routes.projects.path,
    element: Projects,
    allowedPermissions: ["pages.projects.view"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.projectDetails.path,
    element: ProjectDetails,
    allowedPermissions: ["pages.project_details.view"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.editProfile.path,
    element: EditProfile,
  },
  {
    path: routes.users.path,
    element: Users,
    allowedPermissions: ["pages.users.view"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.sandbox.path,
    element: Sandbox,
    allowedPermissions: ["pages.sandbox.view"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.talentProjectMatching.path,
    element: TalentProjectMatching,
    allowedPermissions: ["pages.talent_project_matching.view"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.tenants.path,
    element: Tenants,
    allowedPermissions: ["pages.tenants.view"],
  },
  {
    path: routes.notFound.path,
    element: NotFound,
  },
];

// Create router function that uses the routes configuration
const createRouter = (
  routes: RouteConfig[]
): ReturnType<typeof createBrowserRouter> => {
  const processedRoutes: RouteObject[] = routes.map(
    ({ path, element, props = {}, allowedPermissions, allowedContexts }) => {
      // Return route with role restrictions
      if (allowedPermissions) {
        return {
          path,
          element: createElement(PermissionWrapper, {
            allowedPermissions,
            allowedContexts,
            showAccessDenied: true,
            children: createElement(element, props),
          }),
        };
      }

      // Directly return route
      return {
        path,
        element: createElement(element, props),
      };
    }
  );

  return createBrowserRouter(processedRoutes);
};

// Create router with Layout wrapper for most routes
const router = createRouter(routesConfig);

export default router;
