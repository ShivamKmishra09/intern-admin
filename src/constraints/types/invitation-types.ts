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
    name: string;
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
    name: string;
    email: string;
  };
  token_expiry: number;
  user_status: string;
}

export interface GetAllInvitationsParams {
  page: number;
  pageSize: number;
  searchTerm?: string;
  sortBy?: string;
}

export interface RevokeInvitationParams {
  invitationId: string;
}

export interface ResendInvitationParams {
  invitationId: string;
}
