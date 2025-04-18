import { UserDetails } from "@/constraints/types/core-types";

export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    type: userDetails.type,
    name: userDetails.name,
    imageUri: userDetails.imageUri,
  };
};
