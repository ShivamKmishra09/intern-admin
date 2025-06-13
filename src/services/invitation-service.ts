import { routes } from "@/utils/api";
import axios from "axios";
import { handleError } from "@/utils/error-utils";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { Invitation } from "@/constraints/types/invitation-types";
import { parseInvitations } from "@/utils/parsing-utils";

/**
 * Fetches all invitations with pagination and optional filtering.
 * @param {number} page - The page number to fetch
 * @param {number} pageSize - Number of items per page
 * @param {string} [searchTerm] - Optional search term to filter invitations
 * @param {string} [sortBy] - Optional field to sort by
 * @returns {Promise<ParsedPaginatedData<Invitation>>} Paginated invitation data
 * @throws {Error} If the response format is invalid or an error occurs
 */
export const getAllInvitationsService = async (
  page: number,
  pageSize: number,
  searchTerm?: string,
  sortBy?: string
): Promise<ParsedPaginatedData<Invitation>> => {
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
    throw error;
  }
};

/**
 * Revokes an invitation by setting its status to REVOKED.
 * @param {string} invitationId - The ID of the invitation to revoke
 * @returns {Promise<AxiosResponse | undefined>} The Axios response if successful, undefined if an error occurs
 * @throws {Error} If an error occurs during the request
 */
export const revokeInvitationService = async (invitationId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      `${routes.flexAdmin.user.revokeUser}/${invitationId}/revoke`,
      undefined,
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
 * @param {string} userId - The ID of the user to resend the invitation to
 * @returns {Promise<AxiosResponse | undefined>} The Axios response if successful, undefined if an error occurs
 * @throws {Error} If an error occurs during the request
 */
export const resendInvitationService = async (userId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      `${routes.flexAdmin.user.resendInvitation}/${userId}/resend`,
      undefined,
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
