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
}
