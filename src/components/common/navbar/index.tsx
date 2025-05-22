import logo from "@/assets/images/ic_trumio_logo.png";
import ProfileDropdown from "./profile-dropdown";
import { Link } from "react-router-dom";
import routes from "@/routes";
import { useEffect } from "react";
import { isEmpty } from "lodash";
import { useCoreStore } from "@/stores/core-store";
import { ExternalLink } from "react-feather";
import {
  USER_NAVBAR_ITEMS,
  TENANT_NAVBAR_ITEMS,
} from "@/static/constants/core-constants";
import classNames from "classnames";
import PermissionWrapper from "../wrappers/PermissionWrapper";
import HamburgerMenu from "./HamburgerMenu";

/**
 * Main navigation bar component for the Flexternships application.
 * Provides navigation links, notifications, and user profile access.
 * Handles responsive navigation and work-in-progress state management.
 *
 * @component
 * @returns {JSX.Element | null} The rendered Navbar component or null if user details are loading
 */
export default function Navbar() {
  const userDetails = useCoreStore((state) => state.userDetails);
  const isUserDetailsLoading = useCoreStore(
    (state) => state.isUserDetailsLoading
  );
  // const tenants = useCoreStore((state) => state.tenants);
  // const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const tenants = useCoreStore((state) => state.tenants);
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );

  const isUserContext = userDetails.selectedTenantId === null;
  const navItems = isUserContext ? USER_NAVBAR_ITEMS : TENANT_NAVBAR_ITEMS;

  useEffect(() => {
    populateUserDetails();
  }, []);

  if (isUserDetailsLoading) return null;
  const selectedTenant =
    tenants.length > 0 && userDetails.selectedTenantId
      ? tenants.find((tenant) => tenant.id === userDetails.selectedTenantId) ||
        null
      : null;

  const isActiveRoute = (path: string) => {
    return window.location.pathname.startsWith(path);
  };

  return (
    <nav
      className="sticky top-0 z-50 flex flex-row justify-between items-center bg-white shadow-card px-6"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Left section: Logo and Navigation */}
      <div className="flex flex-row gap-x-5">
        <HamburgerMenu />
        {/* Logo */}
        <Link to={routes.dashboard.path} className="py-4 cursor-pointer">
          <img src={logo} className="h-8" alt="Flexternships Logo" />
        </Link>
        {/* External Link */}
        {!isUserContext && (
          <Link
            to={selectedTenant?.deploymentUrl || ""}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-grey-800 hover:text-primary cursor-pointer"
            aria-label="Visit Trumio website"
          >
            <ExternalLink size={18} />
          </Link>
        )}
        {/* Desktop Navigation */}
        <div className="w-0.5 bg-grey-border my-4 h-7 self-center hidden lg:block" />
        <div className="hidden lg:flex items-center gap-x-12">
          {navItems.map((item) => (
            <PermissionWrapper
              key={item.path}
              allowedPermissions={item.allowedPermissions}
            >
              <Link
                to={item.path}
                className={classNames(
                  "text-base font-normal leading-6 text-grey-800 hover:text-primary cursor-pointer py-5",
                  {
                    "text-primary font-semibold border-b-2 border-primary":
                      isActiveRoute(item.activeTabMatch),
                  }
                )}
              >
                {item.label}
              </Link>
            </PermissionWrapper>
          ))}
        </div>
      </div>

      {/* Right section: Notifications and Profile */}
      <div className="flex flex-row gap-x-6">
        {!isEmpty(userDetails) && <ProfileDropdown />}
      </div>
    </nav>
  );
}
