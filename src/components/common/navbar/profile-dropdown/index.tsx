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
import { ToastType } from "@/constraints/enums/core-enums";
import { Link } from "react-router-dom";
import { showToastMessage } from "@/utils/core-utils";
import { useState } from "react";
import GenericAvatar from "../../avatars/GenericAvatar";

function DelegateProfile() {
  const userDetails = useCoreStore((state) => state.userDetails);

  return (
    <div className="flex flex-row items-center gap-x-3.5 py-3 cursor-pointer">
      <div className="flex flex-col items-end">
        <div className="text-trublue-secondary-500 text-sm font-normal leading-5">
          Trusted Business Systems
        </div>
        <div className="text-xs leading-4.5 font-normal text-trublue-secondary-500">
          {userDetails.name} <span className="text-grey">(Roger Barry)</span>
        </div>
      </div>
      <GenericAvatar name={userDetails.name} imageUri={userDetails?.imageUri} />
    </div>
  );
}

// function GenericProfile() {
//   const userDetails = useCoreStore((state) => state.userDetails);

//   return (
//     <div className="flex flex-row items-center gap-x-3.5 py-3 cursor-pointer">
//       <div className="flex flex-col items-end">
//         <div className="text-trublue-secondary-500 text-sm font-normal leading-5">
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
  const userDetails = useCoreStore((state) => state.userDetails);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logout = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoggingOut(true);
    try {
      showToastMessage(ToastType.SUCCESS, "Logged out successfully");
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while logging out"
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Menu items that require accordion functionality
  const accordionToDisplay = {
    id: "delegates",
    label: "Delegate(s)",
    content: <></>,
  };
  return (
    <>
      <DropdownMenu modal={false}>
        {/* Profile Trigger Button */}
        <DropdownMenuTrigger className="border-b-2 border-transparent data-[state=open]:border-trublue-secondary-500 outline-none">
          <DelegateProfile />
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
            className="p-4 hover:bg-trublue-light cursor-pointer"
          >
            <Link to={""}>
              <div className="flex flex-col gap-y-3">
                <div className="text-grey text-sm font-medium leading-5">
                  Delegate for:
                </div>
                <div className="flex flex-row items-center gap-x-3.5">
                  <GenericAvatar
                    name={`${userDetails.name}`}
                    imageUri={userDetails.imageUri}
                  />
                  <div>
                    <div className="text-sm text-grey font-normal leading-5">{`${userDetails.name}`}</div>
                    <div className="text-xs text-grey-muted font-normal leading-4.5">
                      Client
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </DropdownMenuItem>

          {/* Client Edit Profile Link */}
          <DropdownMenuItem
            asChild
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-trublue-light cursor-pointer"
          >
            <Link to={""}>Edit Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          {/* Accordion Menu Items */}
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem
              value={accordionToDisplay.id}
              key={accordionToDisplay.id}
              className="border-none"
            >
              <AccordionTrigger className="text-sm text-grey font-medium leading-5 p-4 hover:bg-trublue-light data-[state=open]:bg-trublue-light cursor-pointer hover:no-underline">
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="p-0 m-0 cursor-pointer"
                >
                  {accordionToDisplay.label}
                </DropdownMenuItem>
              </AccordionTrigger>
              <AccordionContent className="p-0">
                {accordionToDisplay.content}
              </AccordionContent>
            </AccordionItem>
            <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />
          </Accordion>

          {/* Support Link */}
          <DropdownMenuItem
            onClick={() => {}}
            className="text-sm text-grey font-medium leading-5 p-4 hover:bg-trublue-light cursor-pointer"
          >
            Contact Support
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-0 mx-4 p-0 bg-grey-border" />

          {/* Logout Button */}
          <DropdownMenuItem
            className="text-sm text-error font-medium leading-5 p-4 hover:bg-error-light cursor-pointer"
            onSelect={logout}
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
