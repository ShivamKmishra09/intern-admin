export interface Invitation {
  id: string;
  createdAt: number;
  updatedAt: number;
  invitee: {
    email: string;
    appRoles?: {
      id: string;
      name: string;
      displayName: string;
    }[];
  };
  invitationType: string;
  invitedBy: {
    id: string;
    email: string;
  };
  tokenExpiry: number;
  userStatus: string;
}

export interface RawInvitation {
  id: string;
  created_at: number;
  updated_at: number;
  invitee: {
    email: string;
    app_roles?: {
      id: string;
      name: string;
      display_name: string;
    }[];
  };
  invitation_type: string;
  invited_by: {
    id: string;
    email: string;
  };
  token_expiry: number;
  user_status: string;
}
