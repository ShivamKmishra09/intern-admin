import React, { useEffect, useState, useCallback, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Mail, User } from "react-feather";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { getInvitationsService } from "@/services/invitation-service";
import { Invitation } from "@/constraints/types/invitation-types";
import InvitationCardSkeleton from "./InvitationCardSkeleton";
import RoleBadge from "@/components/common/badges/RoleBadge";

interface InvitationsListProps {
  formatDate: (timestamp: number) => string;
}

const InvitationCard: React.FC<{ invitation: Invitation }> = ({
  invitation,
}) => {
  return (
    <Card className="h-full bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="p-4 pb-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 rounded-full p-2">
              <UserPlus size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-base truncate max-w-[180px]">
                {invitation.invitee.email}
              </h3>
              <p className="text-xs text-muted-foreground">
                {invitation.invitationType}
              </p>
            </div>
          </div>
          <Badge className="bg-blue-500 text-white">Pending</Badge>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-3">
        <div className="flex justify-between gap-3 text-sm">
          <div className="flex items-start gap-2">
            <Mail size={16} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Invitee</p>
              <p className="truncate">{invitation.invitee.email}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <User size={16} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Type</p>
              <p>{invitation.invitationType}</p>
            </div>
          </div>
        </div>

        {/* Roles */}
        {invitation.invitee.appRoles &&
          invitation.invitee.appRoles.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-muted-foreground mb-2">Role</p>
              <div className="flex flex-wrap gap-1">
                <RoleBadge role={invitation.invitee.appRoles[0].displayName} />
              </div>
            </div>
          )}

        {/* Invited by */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-muted-foreground mb-1">Invited by</p>
          <p className="text-sm truncate">{invitation.invitedBy.email}</p>
        </div>
      </CardContent>
    </Card>
  );
};

const InvitationsList: React.FC<InvitationsListProps> = () => {
  const [reset, setReset] = useState(false);
  const loadData = useRef(true);

  useEffect(() => {
    if (loadData.current) {
      loadData.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, []);

  const loadMoreInvitations = useCallback(
    async (page: number, pageSize: number) => {
      try {
        return await getInvitationsService(page, pageSize);
      } catch (error) {
        showToastMessage(
          ToastType.ERROR,
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while fetching invitations"
        );
        return {
          data: [],
          metadata: {
            currentPage: page,
            pageSize,
            totalRecords: 0,
            hasNextPage: false,
          },
        };
      }
    },
    []
  );

  const loader = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(3)].map((_, idx) => (
        <InvitationCardSkeleton key={idx} />
      ))}
    </div>
  );

  return (
    <PaginatedList
      reset={reset}
      renderItem={(invitation: Invitation) => (
        <InvitationCard key={invitation.id} invitation={invitation} />
      )}
      loadMore={loadMoreInvitations}
      pageSize={10}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      loader={loader}
      loaderClassName="col-span-full w-full flex items-center justify-center py-8"
    />
  );
};

export default InvitationsList;
