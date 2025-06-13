import { routes } from "@/utils/api";
import axios from "axios";
import { handleError } from "@/utils/error-utils";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import {
  GetAllInvitationsParams,
  Invitation,
  RevokeInvitationParams,
  ResendInvitationParams,
} from "@/constraints/types/invitation-types";
import { parseInvitations } from "@/utils/parsing-utils";

/**
 * Fetches all invitations with pagination and optional filtering.
 * @param {GetAllInvitationsParams} params - The parameters for fetching invitations
 * @returns {Promise<ParsedPaginatedData<Invitation>>} Paginated invitation data
 * @throws {Error} If the response format is invalid or an error occurs
 */
export const getAllInvitationsService = async (
  params: GetAllInvitationsParams
): Promise<ParsedPaginatedData<Invitation>> => {
  const { page, pageSize, searchTerm, sortBy } = params;
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.user.invitations, {
      ...config,
      params: {
        page,
        page_size: pageSize,
        ...(searchTerm && { search: searchTerm }),
        ...(sortBy && { sort_by: sortBy }),
      },
    });

    if (response?.data?.data) {
      const { metadata, data } = response.data.data;
      return {
        metadata: {
          currentPage: metadata.current_page,
          pageSize: metadata.page_size,
          totalRecords: metadata.total_records,
          hasNextPage: metadata.has_next_page,
        },
        data: parseInvitations(data),
      };
    }

    throw new Error("Invalid response format");
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching invitations"
    );
    return {
      metadata: {
        currentPage: 0,
        pageSize: 0,
        totalRecords: 0,
        hasNextPage: false,
      },
      data: [],
    };
  }
};

/**
 * Revokes an invitation by setting its status to REVOKED.
 * @param {RevokeInvitationParams} params - The parameters for revoking invitation
 * @returns {Promise<AxiosResponse | undefined>} The Axios response if successful, undefined if an error occurs
 * @throws {Error} If an error occurs during the request
 */
export const revokeInvitationService = async ({
  userId,
}: RevokeInvitationParams) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      routes.flexAdmin.user.revokeInvitation(userId),
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while revoking invitation"
    );
  }
};

/**
 * Resends an invitation by sending the invitation email again.
 * @param {ResendInvitationParams} params - The parameters for resending invitation
 * @returns {Promise<AxiosResponse | undefined>} The Axios response if successful, undefined if an error occurs
 * @throws {Error} If an error occurs during the request
 */
export const resendInvitationService = async ({
  userId,
}: ResendInvitationParams) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      routes.flexAdmin.user.resendInvitation(userId),
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while resending invitation"
    );
  }
};
