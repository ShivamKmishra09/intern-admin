import logo from "@/assets/images/ic_trumio_logo.png";
import ProfileDropdown from "./profile-dropdown";
import { Link, useLocation } from "react-router-dom";
import routes from "@/routes";
import { useEffect } from "react";
import { isEmpty } from "lodash";
import classNames from "classnames";
import { useNavigate } from "react-router-dom";
import { NAVBAR_ITEMS } from "@/static/constants/core-constants";
import HamburgerMenu from "./HamburgerMenu";
import { useCoreStore } from "@/stores/core-store";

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
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );

  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Checks if the current route matches the given path
   * @param {string} route - Route path to check against current location
   * @returns {boolean} Whether the current route matches
   */
  const isActiveRoute = (route: string): boolean =>
    location.pathname.includes(route);

  useEffect(() => {
    populateUserDetails();
  }, []);

  if (isUserDetailsLoading) return null;

  return (
    <nav
      className="sticky top-0 z-50 flex flex-row justify-between items-center bg-white shadow-card px-6 lg:px-10"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Left section: Logo and Navigation */}
      <div className="flex flex-row gap-x-5">
        {/* <HamburgerMenu /> */}
        {/* Logo */}
        <Link to={routes.dashboard.path} className="py-4 cursor-pointer">
          <img src={logo} className="h-8" alt="Flexternships Logo" />
        </Link>
        {/* Desktop Navigation */}
        {/* <div className="w-0.5 bg-grey-border my-4 h-7 self-center d-none d-lg-block" />
        <div className="flex-row items-center gap-x-12 d-none d-lg-flex">
          {NAVBAR_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={classNames(
                'text-base font-normal leading-6 text-grey-800 hover:text-trublue-secondary-500 cursor-pointer py-5',
                {
                  'text-trublue-secondary-500 font-semibold border-b-2 border-trublue-secondary-500': isActiveRoute(
                    item.activeTabMatch,
                  ),
                },
              )}
            >
              {item.label}
            </Link>
          ))}
        </div> */}
      </div>

      {/* Right section: Notifications and Profile */}
      <div className="flex flex-row gap-x-6">
        {!isEmpty(userDetails) && <ProfileDropdown />}
      </div>
    </nav>
  );
}
