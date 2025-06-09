export interface Invitation {
  id: string;
  invitee: {
    email: string;
    appRoles: Array<{
      id: string;
      name: string;
      displayName: string;
    }>;
  };
  invitationType: string;
  invitedBy: {
    id: string;
    email: string;
  };
}
