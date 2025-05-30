export type User = {
  id: string;
  name: string;
  email: string;
  roles: string[];
  status: string;
  lastLogin: number;
  permissions: string[][];
  imageUrl?: string;
  createdAt: number;
  lastActive: number;
  appRoles?: any[];
  accountStatus?: string;
  userType?: string;
};

export type TenantUser = {
  id: string;
  email: string;
  emailVerified: boolean;
  phone: string;
  phoneVerified: boolean;
  countryCode: string;
  userType: string;
  isFlextern: boolean;
  oauthType: string;
  checkpoint: string;
  retryCount: number;
  lastActive: number | null;
  lastLogin: number | null;
  status: string;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
  appRoles: Array<{
    id: string;
    name: string;
    userType: string;
    permissionLabels?: any;
  }>;
  roles: string[];
};

export interface BaseUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export interface UpdateData {
  appRoles?: string[];
  accountStatus?: string;
  name?: string;
}

export interface UpdateTenant {
  tenantId: string;
  name?: string;
  deploymentUrl?: string;
}
