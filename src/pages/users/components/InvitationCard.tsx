import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Mail,
  Clock,
  Calendar,
  XCircle,
  RefreshCw,
} from "react-feather";
import {
  ToastType,
  UserRegistrationStatus,
} from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { Invitation } from "@/constraints/types/invitation-types";
import RoleBadge from "@/components/common/badges/RoleBadge";
import {
  revokeInvitationService,
  resendInvitationService,
} from "@/services/invitation-service";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import classNames from "classnames";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { USER_REGISTRATION_STATUS_DISPLAY } from "@/static/constants/core-constants";

interface InvitationCardProps {
  invitation: Invitation;
  onInvitationRevoked: () => void;
}

const InvitationCard: React.FC<InvitationCardProps> = ({
  invitation,
  onInvitationRevoked,
}) => {
  const [isRevoking, setIsRevoking] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };

  const handleRevokeInvitation = async () => {
    try {
      setIsRevoking(true);
      await revokeInvitationService({ invitationId: invitation.id });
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
      await resendInvitationService({ invitationId: invitation.id });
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

  const isTokenExpired =
    invitation.userStatus === UserRegistrationStatus.REVOKED ||
    invitation.tokenExpiry <= Date.now();

  return (
    <Card className="h-full bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border-0">
      <CardHeader className="px-3 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 rounded-full p-2">
              <UserPlus size={16} className="text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-sm truncate max-w-[180px]">
                  {invitation.invitee.email}
                </h3>
                <Badge className="bg-blue-500 text-white text-xs">
                  {USER_REGISTRATION_STATUS_DISPLAY[invitation.userStatus]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {invitation.invitationType}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SecondaryButton
              className="h-7 px-2 text-xs flex items-center gap-1"
              onClick={handleResendInvitation}
              disabled={isResending}
              aria-label="Resend invitation"
            >
              <RefreshCw
                size={14}
                className={classNames({
                  "animate-spin": isResending,
                })}
              />
              <span>Resend</span>
            </SecondaryButton>
            {invitation.userStatus === UserRegistrationStatus.UNREGISTERED && (
              <SecondaryButton
                className={classNames(
                  "h-7 px-2 text-xs flex items-center gap-1",
                  "text-red-600 hover:text-red-700 hover:bg-red-50"
                )}
                onClick={handleRevokeInvitation}
                disabled={isRevoking}
                aria-label="Revoke invitation"
              >
                <XCircle
                  size={14}
                  className={classNames({
                    "animate-spin": isRevoking,
                  })}
                />
                <span>Revoke</span>
              </SecondaryButton>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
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
              <p className="text-xs text-muted-foreground">Token Expiry</p>
              <div className="flex items-center gap-2">
                <p className="text-xs">{formatDate(invitation.tokenExpiry)}</p>
                <Badge
                  className={classNames("text-xs", {
                    "bg-green-500": !isTokenExpired,
                    "bg-red-500": isTokenExpired,
                  })}
                >
                  {isTokenExpired ? "Expired" : "Active"}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Roles and Invited By */}
        <div className="mt-2 pt-2 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-start gap-2">
              <UserPlus size={14} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Roles</p>
                <div className="flex flex-wrap gap-1">
                  {invitation.invitee.appRoles?.map((role, index) => (
                    <RoleBadge key={index} role={role.displayName} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Mail size={14} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Invited By</p>
                <p className="text-xs truncate">{invitation.invitedBy.email}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvitationCard;
