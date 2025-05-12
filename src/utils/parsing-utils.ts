import { UserDetails } from "@/constraints/types/core-types";
import { Roles } from "@/constraints/types/core-types";

export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    roles: userDetails.roles,
    name: userDetails.name,
    email: userDetails.email,
    imageUri: userDetails.imageUri,
    permissions: userDetails.permissions,
  };
};

export const parseRoles = (roles: any): Roles => {
  return {
    id: roles._id,
    name: roles.name,
    userType: roles.user_type,
  };
};
