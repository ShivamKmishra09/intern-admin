import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { Invitation } from "@/constraints/types/invitation-types";
import { routes } from "@/utils/api";
import { parseInvitations } from "@/utils/parsing-utils";
import { handleError } from "@/utils/error-utils";
import axios from "axios";

export const getInvitationsService = async (
  page: number,
  pageSize: number
): Promise<ParsedPaginatedData<Invitation>> => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.user.invitations, {
      ...config,
      params: {
        page,
        page_size: pageSize,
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
