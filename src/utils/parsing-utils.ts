import { UserDetails } from "@/constraints/types/core-types";

export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    role: userDetails.role,
    name: userDetails.name,
    email: userDetails.email,
    imageUri: userDetails.imageUri,
    permissions: userDetails.permissions,
  };
};
