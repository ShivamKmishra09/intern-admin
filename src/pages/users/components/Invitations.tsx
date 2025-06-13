import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import InvitationsList from "./InvitationsList";
import InvitationsFilterSortBar from "./InvitationsFilterSortBar";
import { useDebounce } from "@/hooks/useDebounce";
import routes from "@/routes";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import AddUserModal from "@/components/common/modals/user/AddUserModal";
import { ToastType } from "@/constraints/enums/core-enums";
import { inviteUserService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";

const Invitations: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const handleUserInvitation = async (
    email: string,
    roles: string[],
    onSuccess?: () => void
  ) => {
    try {
      const response = await inviteUserService(email, roles);
      showToastMessage(
        ToastType.SUCCESS,
        response?.data.message || "User Invited Successfully"
      );
      onSuccess?.();
      return response;
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "An error occurred while fetching recognition stats"
      );
    }
  };

  const handleAddUser = async (email: string, roles: string[]) => {
    await handleUserInvitation(email, roles, () => {
      setRefresh((prev) => !prev);
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          <div className="mb-6">
            <TextButton
              icon={<ArrowLeft size={16} className="text-primary" />}
              text="Back to Users"
              onClick={() => navigate(routes.app_users.generate())}
            />
          </div>

          {/* Invitations Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Invitations
                  </CardTitle>
                  <CardDescription>
                    View all pending user invitations
                  </CardDescription>
                </div>
                <PermissionWrapper allowedPermissions={["users.create"]}>
                  <PrimaryButton onClick={() => setIsAddModalOpen(true)}>
                    <span className="hidden sm:inline">Add User</span>
                  </PrimaryButton>
                </PermissionWrapper>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <InvitationsFilterSortBar
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </div>
              <InvitationsList
                refresh={refresh}
                searchTerm={debouncedSearchTerm}
                sortBy={sortBy}
              />
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onAdd={handleAddUser}
      />
    </div>
  );
};

export default Invitations;
