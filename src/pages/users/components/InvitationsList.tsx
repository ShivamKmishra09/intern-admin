import React, { useState, useEffect, useCallback, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { getAllInvitationsService } from "@/services/invitation-service";
import { Invitation } from "@/constraints/types/invitation-types";
import InvitationCardSkeleton from "./InvitationCardSkeleton";
import InvitationCard from "./InvitationCard";

interface InvitationsListProps {
  refresh: boolean;
  searchTerm: string;
  sortBy: string;
}

const InvitationsList: React.FC<InvitationsListProps> = ({
  refresh,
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
  }, [searchTerm, sortBy, refresh]);

  const loadMoreInvitations = useCallback(
    async (page: number, pageSize: number) => {
      try {
        const result = await getAllInvitationsService({
          page,
          pageSize,
          searchTerm: searchTerm || undefined,
          sortBy: sortBy || undefined,
        });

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
