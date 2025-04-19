import { ReactNode, useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
import { Link } from "react-router-dom";
import routes from "@/routes";
import { isEmpty } from "lodash";
import GenericSpinner from "../spinners/GenericSpinner";
import { UserRole, ApplicationContext } from "@/constraints/enums/core-enums";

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
 * @param children - The content to render if the user has permission
 */
const PermissionWrapper = ({
  allowedRoles,
  showAccessDenied = false,
  children,
}: PermissionWrapperProps) => {
  const isUserDetailsLoading = useCoreStore(
    (state) => state.isUserDetailsLoading
  );
  const userDetails = useCoreStore((state) => state.userDetails);
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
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
  const hasPermission =
    !isEmpty(userDetails.roles) &&
    userDetails.roles.some((role) => allowedRoles.includes(role));

  if (hasPermission) {
    return <>{children}</>;
  }

  if (showAccessDenied) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-xl font-medium text-grey-800 mb-2">
          Access Denied
        </h2>
        <p className="text-grey-600">
          You don't have permission to access this content.
        </p>
        <Link
          to={routes.dashboard.path}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-md transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return null;
};

export default PermissionWrapper;
