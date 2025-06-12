import React, { useState, useEffect, useCallback, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Mail,
  User,
  Clock,
  Calendar,
  XCircle,
  RefreshCw,
} from "react-feather";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { getAllInvitationsService } from "@/services/invitation-service";
import { Invitation } from "@/constraints/types/invitation-types";
import InvitationCardSkeleton from "./InvitationCardSkeleton";
import RoleBadge from "@/components/common/badges/RoleBadge";
import { Button } from "@/components/ui/button";
import {
  revokeInvitationService,
  resendInvitationService,
} from "@/services/invitation-service";

interface InvitationsListProps {
  formatDate: (timestamp: number) => string;
  searchTerm: string;
  sortBy: string;
}

interface InvitationCardProps {
  invitation: Invitation;
  formatDate: (timestamp: number) => string;
  onInvitationRevoked: () => void;
}

const InvitationCard: React.FC<InvitationCardProps> = ({
  invitation,
  formatDate,
  onInvitationRevoked,
}) => {
  const [isRevoking, setIsRevoking] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const handleRevokeInvitation = async () => {
    try {
      setIsRevoking(true);
      const revokeResponse = await revokeInvitationService(invitation.id);

      if (revokeResponse?.data?.status !== "SUCCESS") {
        throw new Error(
          revokeResponse?.data?.errorData?.message ||
            "Failed to revoke invitation"
        );
      }

      showToastMessage(ToastType.SUCCESS, "Invitation revoked successfully");
      onInvitationRevoked();
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while revoking invitation"
      );
    } finally {
      setIsRevoking(false);
    }
  };

  const handleResendInvitation = async () => {
    try {
      setIsResending(true);
      const resendResponse = await resendInvitationService(invitation.id);

      if (resendResponse?.data?.status !== "SUCCESS") {
        throw new Error(
          resendResponse?.data?.errorData?.message ||
            "Failed to resend invitation"
        );
      }

      showToastMessage(ToastType.SUCCESS, "Invitation resent successfully");
      onInvitationRevoked();
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while resending invitation"
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <Card className="h-full bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border-0">
      <CardHeader className="p-3 pb-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 rounded-full p-2">
              <UserPlus size={16} className="text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-sm truncate max-w-[180px]">
                {invitation.invitee.email}
              </h3>
              <p className="text-xs text-muted-foreground">
                {invitation.invitationType}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2 text-xs flex items-center gap-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
              onClick={handleResendInvitation}
              disabled={isResending}
              title="Resend invitation"
            >
              <RefreshCw
                size={14}
                className={isResending ? "animate-spin" : ""}
              />
              <span>Resend</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2 text-xs flex items-center gap-1 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
              onClick={handleRevokeInvitation}
              disabled={isRevoking}
              title="Revoke invitation"
            >
              <XCircle size={14} className={isRevoking ? "animate-spin" : ""} />
              <span>Revoke</span>
            </Button>
            <Badge className="bg-blue-500 text-white text-xs">
              {invitation.userStatus}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-3 pt-2">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-start gap-2">
            <Mail size={14} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Invitee</p>
              <p className="text-xs truncate">{invitation.invitee.email}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <User size={14} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Type</p>
              <p className="text-xs">{invitation.invitationType}</p>
            </div>
          </div>
        </div>

        {/* Timestamps */}
        <div className="mt-2 pt-2 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-start gap-2">
              <Calendar size={14} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-xs">{formatDate(invitation.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock size={14} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="text-xs">{formatDate(invitation.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Token Expiry */}
        <div className="mt-2 pt-2 border-t border-gray-100">
          <div className="flex items-start gap-2">
            <Clock size={14} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Token Expiry</p>
              <div className="flex items-center gap-2">
                <p className="text-xs">{formatDate(invitation.tokenExpiry)}</p>
                <Badge
                  className={
                    invitation.tokenExpiry > Date.now()
                      ? "bg-green-500 text-xs"
                      : "bg-red-500 text-xs"
                  }
                >
                  {invitation.tokenExpiry > Date.now() ? "Active" : "Expired"}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Roles */}
        {invitation.invitee.appRoles &&
          invitation.invitee.appRoles.length > 0 && (
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-muted-foreground mb-1">Role</p>
              <div className="flex flex-wrap gap-1">
                <RoleBadge role={invitation.invitee.appRoles[0].displayName} />
              </div>
            </div>
          )}

        {/* Invited by */}
        <div className="mt-2 pt-2 border-t border-gray-100">
          <p className="text-xs text-muted-foreground mb-1">Invited by</p>
          <p className="text-xs truncate">{invitation.invitedBy.email}</p>
        </div>
      </CardContent>
    </Card>
  );
};

const InvitationsList: React.FC<InvitationsListProps> = ({
  formatDate,
  searchTerm,
  sortBy,
}) => {
  const [reset, setReset] = useState(false);
  const initialLoad = useRef(true);

  const handleInvitationRevoked = useCallback(() => {
    setReset((prev) => !prev);
  }, []);

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchTerm, sortBy]);

  const loadMoreInvitations = useCallback(
    async (page: number, pageSize: number) => {
      try {
        const result = await getAllInvitationsService(
          page,
          pageSize,
          searchTerm || undefined,
          sortBy || undefined
        );

        return result;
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
    [searchTerm, sortBy]
  );

  const loader = (
    <div className="space-y-4">
      {[...Array(2)].map((_, idx) => (
        <InvitationCardSkeleton key={idx} />
      ))}
    </div>
  );

  return (
    <PaginatedList<Invitation>
      reset={reset}
      renderItem={(invitation: Invitation) => (
        <InvitationCard
          key={invitation.id}
          invitation={invitation}
          formatDate={formatDate}
          onInvitationRevoked={handleInvitationRevoked}
        />
      )}
      loadMore={loadMoreInvitations}
      pageSize={10}
      className="space-y-4"
      loader={loader}
    />
  );
};

export default InvitationsList;
