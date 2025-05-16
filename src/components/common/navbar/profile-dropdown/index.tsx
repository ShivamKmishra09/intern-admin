import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCoreStore } from "@/stores/core-store";
import { Link } from "react-router-dom";
import { getTextByRoles } from "@/utils/core-utils";
import { useEffect, useState } from "react";
import GenericAvatar from "../../avatars/GenericAvatar";
import {
  Edit,
  Users,
  Activity,
  Settings,
  HelpCircle,
  LogOut,
  Shield,
} from "react-feather";
import TenantAccordionBody from "./TenantAccordionBody";
import routes from "@/routes";
import { useNavigate } from "react-router-dom";
import { logout } from "@/utils/core-utils";
import { useRoleStore } from "@/stores/roles-store";

function TenantProfile() {
  const userDetails = useCoreStore((state) => state.userDetails);
  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const availableRoles = useRoleStore((state) => state.roles);
  const populateRoles = useRoleStore((state) => state.populateRoles);
  const selectedTenant =
    currentTenantIndex !== null && tenants.length > 0
      ? tenants[currentTenantIndex]
      : null;

  useEffect(() => {
    populateRoles();
  }, []);
  return (
    <div className="flex flex-row items-center gap-x-3.5 py-3 cursor-pointer">
      <div className="flex flex-col items-end">
        <div className="text-primary text-sm font-normal leading-5">
          {selectedTenant
            ? selectedTenant.companyName
            : getTextByRoles(userDetails.roles, availableRoles)}
        </div>
        <div className="text-xs leading-4.5 font-normal text-primary">
          {selectedTenant ? (
            <>
              {userDetails.name}{" "}
              <span className="text-grey">
                ({getTextByRoles(userDetails.roles)})
              </span>
            </>
          ) : (
            <span className="text-grey">{userDetails.name}</span>
          )}
        </div>
      </div>
      {selectedTenant ? (
        <GenericAvatar
          name={selectedTenant.companyName}
          // imageUri={selectedTenant.logo}
          size="sm"
        />
      ) : (
        <div className="size-10 rounded-full bg-gray-800 flex items-center justify-center">
          <Shield size={16} className="text-white" />
        </div>
      )}
    </div>
  );
}

// function GenericProfile() {
//   const userDetails = useCoreStore((state) => state.userDetails);

//   return (
//     <div className="flex flex-row items-center gap-x-3.5 py-3 cursor-pointer">
//       <div className="flex flex-col items-end">
//         <div className="text-primary text-sm font-normal leading-5">
//           {userDetails.name}
//         </div>
//         <div className="text-xs leading-4.5 font-normal text-grey">Admin</div>
//       </div>
//       <GenericAvatar name={userDetails.name} imageUri={userDetails.imageUri} />
//     </div>
//   );
// }

// Component for the profile dropdown menu
export default function ProfileDropdown() {
  const navigate = useNavigate();
  const userDetails = useCoreStore((state) => state.userDetails);
  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const availableRoles = useRoleStore((state) => state.roles);

  const selectedTenant =
    currentTenantIndex !== null && tenants.length > 0
      ? tenants[currentTenantIndex]
      : null;

  const handleLogout = (event: Event): void => {
    event.preventDefault();
    logout(navigate, setIsLoggingOut);
  };

  return (
    <>
      <DropdownMenu modal={false}>
        {/* Profile Trigger Button */}
        <DropdownMenuTrigger className="border-b-2 border-transparent data-[state=open]:border-primary outline-none">
          <TenantProfile />
        </DropdownMenuTrigger>

        {/* Dropdown Content */}
        <DropdownMenuContent
          className="bg-white w-[90vw] max-w-96 pt-2 pb-1 px-0 outline-none border-none"
          sideOffset={8}
          align="end"
        >
          {/* Public Profile Link */}
          <DropdownMenuItem
            asChild
            className="p-4 hover:bg-primary-light cursor-pointer rounded-none"
          >
            <Link to={""}>
              <div className="flex flex-col gap-y-3">
                {/* <div className="text-grey text-sm font-medium leading-5">
                  Current Selection
                </div> */}
                <div className="flex flex-row items-center gap-x-3.5">
                  <GenericAvatar
                    name={`${userDetails.name}`}
                    // imageUri={userDetails.imageUri}
                    size="sm"
                  />
                  <div>
                    <div className="text-sm text-grey font-normal leading-5">{`${userDetails.name}`}</div>
                    <div className="text-xs text-grey-muted font-normal leading-4.5">
                      {getTextByRoles(userDetails.roles, availableRoles)}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </DropdownMenuItem>

          {/* Client Edit Profile Link */}
          <DropdownMenuItem
            asChild
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-primary-light cursor-pointer rounded-none"
          >
            <Link to={routes.editProfile.generate()}>
              <div className="flex items-center">
                <Edit size={18} className="mr-2" />
                Edit Profile
              </div>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          {/* Accordion Menu Items */}
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="tenants" className="border-none">
              <AccordionTrigger className="text-sm text-grey font-medium leading-5 p-4 hover:bg-primary-light data-[state=open]:bg-primary-light cursor-pointer hover:no-underline rounded-none">
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="p-0 m-0 cursor-pointer w-full hover:bg-transparent hover:text-grey"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center">
                      <Users size={18} className="mr-2" />
                      <span>Tenant(s)</span>
                    </div>
                    {selectedTenant && (
                      <div className="flex items-center ml-2 text-xs text-primary-dark font-medium bg-primary-lighter px-2 py-0.5 rounded-full">
                        {selectedTenant.companyName}
                      </div>
                    )}
                  </div>
                </DropdownMenuItem>
              </AccordionTrigger>
              <AccordionContent className="p-0">
                <TenantAccordionBody />
              </AccordionContent>
            </AccordionItem>
            <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />
          </Accordion>

          <DropdownMenuItem
            onClick={() => {}}
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-primary-light cursor-pointer rounded-none"
          >
            <div className="flex items-center">
              <Activity size={18} className="mr-2" />
              Activity
            </div>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          <DropdownMenuItem
            onClick={() => {}}
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-primary-light cursor-pointer rounded-none"
          >
            <div className="flex items-center">
              <Settings size={18} className="mr-2" />
              Settings
            </div>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          {/* Support Link */}
          <DropdownMenuItem
            onClick={() => {}}
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-primary-light cursor-pointer rounded-none"
          >
            <div className="flex items-center">
              <HelpCircle size={18} className="mr-2" />
              Help & Support
            </div>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          {/* Logout Button */}
          <DropdownMenuItem
            className="p-4 hover:bg-error-light cursor-pointer rounded-none"
            onSelect={handleLogout}
          >
            <div className="flex items-center text-sm text-error font-medium leading-5">
              <LogOut size={18} className="mr-2 text-error" />
              {isLoggingOut ? "Logging out..." : "Logout"}
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
