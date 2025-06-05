import { ReactNode, useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
import { Navigate, useNavigate } from "react-router-dom";
import routes from "@/routes";
import { isEmpty } from "lodash";
import GenericSpinner from "../spinners/GenericSpinner";
import { ApplicationContext } from "@/constraints/enums/core-enums";
import PrimaryButton from "../buttons/PrimaryButton";

type PermissionWrapperProps = {
  allowedPermissions?: string[];
  showAccessDenied?: boolean;
  allowedContexts?: ApplicationContext[];
  children: ReactNode;
};

/**
 * A wrapper component that conditionally renders children based on user permissions and application context
 *
 * @param props - The component props
 * @param props.allowedPermissions - List of permissions that are allowed to access the content
 * @param props.showAccessDenied - Whether to show an access denied message (true) or render nothing (false)
 * @param props.allowedContexts - List of application contexts that are allowed to access the content
 * @param props.children - The content to render if the user has permission
 * @returns The children if user has permission, an access denied message, or null
 */
const PermissionWrapper = ({
  allowedPermissions,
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
    (state) => state.userDetails.selectedTenant !== null
  );

  const populateBlobSasTokenParams = useCoreStore(
    (state) => state.populateBlobSasTokenParams
  );
  useEffect(() => {
    populateUserDetails();
    populateBlobSasTokenParams();
  }, [populateUserDetails, populateBlobSasTokenParams]);

  if (isUserDetailsLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <GenericSpinner className="size-10" />
      </div>
    );
  }

  if (isEmpty(userDetails)) {
    return <Navigate to={routes.signin.generate()} />;
  }

  // Check if user has any of the allowed roles
  const hasComponentPermission =
    !allowedPermissions ||
    (!isEmpty(userDetails.permissions) &&
      userDetails.permissions.some((permission) =>
        allowedPermissions.includes(permission)
      ));

  const currentContext = isTenantSelected
    ? ApplicationContext.TENANT
    : ApplicationContext.USER;
  const hasContextPermission =
    !allowedContexts || allowedContexts.includes(currentContext); // considers permission if no context is specified

  if (hasComponentPermission && hasContextPermission) {
    return <>{children}</>;
  }

  if (showAccessDenied) {
    // If access is denied due to context, redirect to dashboard
    if (!hasContextPermission)
      return <Navigate to={routes.dashboard.generate()} />;

    // If access is denied due to component permission, show access denied message
    return (
      <div className="flex flex-col h-screen">
        <div className="flex flex-col items-center justify-center p-8 text-center grow">
          <h2 className="text-xl font-medium text-grey-800 mb-2">
            Access Denied
          </h2>
          <p className="text-grey-600 max-w-[500px] mb-6">
            You don't have permission to access this content. Please contact
            your administrator.
          </p>
          <PrimaryButton onClick={() => navigate(routes.dashboard.generate())}>
            Back to Home
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return null;
};

export default PermissionWrapper;
