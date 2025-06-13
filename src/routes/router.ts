import routes from ".";
import { createBrowserRouter, Navigate, RouteObject } from "react-router-dom";
import { createElement, ComponentType } from "react";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";

// Page Imports
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/signup";
import Signin from "@/pages/signin";
import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import ProjectDetails from "@/pages/project-details";
import AppUsers from "@/pages/users/AppUsers";
import TenantUsers from "@/pages/users/TenantUsers";
import Invitations from "@/pages/users/components/Invitations";
import EditProfile from "@/pages/edit-profile";
import Sandbox from "@/pages/sandbox";
import { ApplicationContext, LayoutType } from "@/constraints/enums/core-enums";
import Tenants from "@/pages/tenants";
import TpmWorkflowDetails from "@/pages/talent-project-matching/details";
import TpmWorkflows from "@/pages/talent-project-matching";
import BlankLayout from "@/layout/BlankLayout";
import DefaultLayout from "@/layout/DefaultLayout";
import RolesManagement from "@/pages/roles";
import CreateTpmWorkflow from "@/pages/talent-project-matching/create";
import forgotPassword from "@/pages/forgot-password";
import ProjectTeamMember from "@/pages/project-details/project-team-member";
import GiveMilestoneFeedback from "@/pages/project-details/give-milestone-feedback";
import ActivityTracker from "@/pages/activity-tracker";

// Define route configuration type
interface RouteConfig {
  path: string;
  element: ComponentType<any> | typeof Navigate;
  props?: Record<string, any>;
  allowedPermissions?: string[];
  allowedContexts?: ApplicationContext[];
  layout?: LayoutType;
}

// Define routes configuration
const routesConfig: RouteConfig[] = [
  {
    path: routes.home.path,
    element: Navigate,
    props: { to: routes.dashboard.path },
    layout: LayoutType.BLANK,
  },
  {
    path: routes.signup.path,
    element: Signup,
    layout: LayoutType.BLANK,
  },
  {
    path: routes.signin.path,
    element: Signin,
    layout: LayoutType.BLANK,
  },
  {
    path: routes.forgotPassword.path,
    element: forgotPassword,
    layout: LayoutType.BLANK,
  },
  {
    path: routes.dashboard.path,
    element: Dashboard,
    allowedPermissions: ["pages.dashboard"],
  },
  {
    path: routes.activityTracker.path,
    element: ActivityTracker,
    allowedPermissions: ["pages.dashboard"],
  },
  {
    path: routes.projects.path,
    element: Projects,
    allowedPermissions: ["pages.projects"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.projectDetails.path,
    element: ProjectDetails,
    allowedPermissions: ["pages.project_details"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.projectDetailsTab.path,
    element: ProjectDetails,
    allowedPermissions: ["pages.project_details"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.projectTeamMember.path,
    element: ProjectTeamMember,
    // allowedPermissions: ["pages.project_team_member"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.projectMilestoneFeedback.path,
    element: GiveMilestoneFeedback,
    // allowedPermissions: ["pages.project_milestone_feedback"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.editProfile.path,
    element: EditProfile,
  },
  {
    path: routes.app_users.path,
    element: AppUsers,
    allowedPermissions: ["pages.app_users"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.tenant_users.path,
    element: TenantUsers,
    allowedPermissions: ["pages.tenant_users"],
    allowedContexts: [ApplicationContext.TENANT],
  },
  {
    path: routes.roles.path,
    element: RolesManagement,
    allowedPermissions: ["pages.roles"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.invitations.path,
    element: Invitations,
    allowedPermissions: ["pages.roles"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.sandbox.path,
    element: Sandbox,
    allowedPermissions: ["pages.sandbox"],
  },
  {
    path: routes.tpmWorkflows.path,
    element: TpmWorkflows,
    allowedPermissions: ["pages.talent_project_matching"],
  },
  {
    path: routes.createTpmWorkflow.path,
    element: CreateTpmWorkflow,
    allowedPermissions: ["pages.talent_project_matching"],
  },
  {
    path: routes.tpmWorkflowDetails.path,
    element: TpmWorkflowDetails,
    allowedPermissions: ["pages.talent_project_matching"],
  },
  {
    path: routes.tenants.path,
    element: Tenants,
    allowedPermissions: ["pages.tenants"],
    allowedContexts: [ApplicationContext.USER],
  },
  {
    path: routes.notFound.path,
    element: NotFound,
    layout: LayoutType.BLANK,
  },
];

// Create router function that uses the routes configuration
const createRouter = (
  routes: RouteConfig[]
): ReturnType<typeof createBrowserRouter> => {
  const processedRoutes: RouteObject[] = routes.map(
    ({
      path,
      element,
      props = {},
      allowedPermissions,
      allowedContexts,
      layout,
    }) => {
      if (!layout) {
        layout = LayoutType.DEFAULT;
      }

      const LayoutComponent =
        layout === LayoutType.BLANK ? BlankLayout : DefaultLayout;

      // Return route with role restrictions
      if (allowedPermissions || allowedContexts) {
        return {
          path,
          element: createElement(LayoutComponent, {
            children: createElement(PermissionWrapper, {
              allowedPermissions,
              allowedContexts,
              showAccessDenied: true,
              children: createElement(element, props),
            }),
          }),
        };
      }

      // Directly return route
      return {
        path,
        element: createElement(LayoutComponent, {
          children: createElement(element, props),
        }),
      };
    }
  );

  return createBrowserRouter(processedRoutes);
};

// Create router with Layout wrapper for most routes
const router = createRouter(routesConfig);

export default router;
