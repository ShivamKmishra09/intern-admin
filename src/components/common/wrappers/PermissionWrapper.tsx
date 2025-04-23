import { ReactNode, useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { isEmpty } from "lodash";
import GenericSpinner from "../spinners/GenericSpinner";
import { UserRole, ApplicationContext } from "@/constraints/enums/core-enums";
import Navbar from "../navbar";
import PrimaryButton from "../buttons/PrimaryButton";

interface PermissionWrapperProps {
  allowedRoles: UserRole[];
  showAccessDenied?: boolean;
  allowedContexts?: ApplicationContext[];
  children: ReactNode;
}

/**
 * A wrapper component that conditionally renders children based on user roles
 *
 * @param allowedRoles - List of roles that are allowed to access the content
 * @param showAccessDenied - Whether to show an access denied message (true) or render nothing (false)
 * @param allowedContexts - List of contexts that are allowed to access the content
 * @param children - The content to render if the user has permission
 */
const PermissionWrapper = ({
  allowedRoles,
  showAccessDenied = false,
  allowedContexts,
  children,
}: PermissionWrapperProps) => {
  const navigate = useNavigate();
  const isUserDetailsLoading = useCoreStore(
    (state) => state.isUserDetailsLoading
  );
  const userDetails = useCoreStore((state) => state.userDetails);
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );
  const isTenantSelected = useCoreStore(
    (state) => state.currentTenantIndex !== null
  );

  useEffect(() => {
    populateUserDetails();
  }, [populateUserDetails]);

  if (isUserDetailsLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <GenericSpinner className="size-10" />
      </div>
    );
  }

  // Check if user has any of the allowed roles
  const hasRolePermission =
    !isEmpty(userDetails.roles) &&
    userDetails.roles.some((role) => allowedRoles.includes(role));

  const currentContext = isTenantSelected
    ? ApplicationContext.TENANT
    : ApplicationContext.USER;
  const hasContextPermission =
    !allowedContexts || allowedContexts.includes(currentContext); // considers permission if no context is specified

  if (hasRolePermission && hasContextPermission) {
    return <>{children}</>;
  }

  if (showAccessDenied) {
    return (
      <div className="flex flex-col h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center p-8 text-center grow">
          <h2 className="text-xl font-medium text-grey-800 mb-2">
            Access Denied
          </h2>
          <p className="text-grey-600 max-w-[500px] mb-6">
            {!hasRolePermission
              ? "You don't have permission to access this content. Please contact your administrator."
              : "You can't access this with the current app context. Please switch context to access."}
          </p>
          <PrimaryButton onClick={() => navigate(routes.dashboard.path)}>
            Back to Home
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return null;
};

export default PermissionWrapper;
