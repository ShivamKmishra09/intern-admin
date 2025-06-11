import axios from "axios";
import {
  parseFeedbackSkeletons,
  parsePermissionsList,
} from "@/utils/parsing-utils";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";

/**
 * Uploads a file to a specified URL.
 * @param url - The URL to upload the file to.
 * @param file - The file to be uploaded.
 * @param setUploadProgress - A function to set the upload progress.
 * @param index - The index of the file being uploaded.
 * @returns A Promise that resolves to the upload response.
 */
export const uploadFileToUrl = async (
  url: string,
  file: any,
  setUploadProgress?: Function,
  index?: number
) => {
  const uploadResponse = await axios.put(url, file, {
    headers: {
      "x-ms-blob-type": "BlockBlob",
      "Content-Type": "multipart/form-data",
      "Content-File-Type": file.type,
    },
    onUploadProgress: (progressEvent) => {
      const progress = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total!
      );
      setUploadProgress && setUploadProgress(progress, index);
    },
    withCredentials: true,
  });
  return uploadResponse;
};

/**
 * Fetches all permissions from the backend.
 * @returns A Promise that resolves to the permissions list.
 */
export const getPermissionsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.permissions.getPermissions,
      config
    );
    return parsePermissionsList(response.data.data);
  } catch (error) {
    handleError(error as Error, "Failed to fetch permissions");
    return [];
  }
};

/**
 * Fetches the feedback skeletons from the API.
 * @returns A Promise that resolves to the feedback skeletons.
 */
export const getFeedbackSkeletonsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getFeedbackData,
      config
    );
    return parseFeedbackSkeletons(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching feedback skeletons"
    );
  }
};
