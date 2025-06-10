export interface RolePermission {
  id: string;
  name: string;
  permission: string;
  isChecked?: boolean;
  apis: Array<{
    method: string;
    endpoint: string;
  }>;
}

export interface Role {
  id: string;
  name: string;
  displayName: string;
  description: string;
  usersCount: number;
  permissions: RolePermission[];
  allPermissions?: RolePermission[];
  permissionsCount: number;
  createdAt?: number;
  updatedAt?: number;
  isDeleted?: boolean;
  createdBy?: string;
  updatedBy?: string;
}

export interface CreateRolePayload {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
}

export interface UpdateRolePayload {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
}

export interface RoleModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onSave: (role: Role) => void;
  availablePermissions: RolePermission[];
  isLoadingPermissions: boolean;
}

export interface DeleteRoleModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onConfirm: (roleId: string) => void;
}

export interface PermissionsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onSave?: (role: Role) => void;
  readOnly?: boolean;
}

export interface PermissionCategoryProps {
  category: string;
  permissions: RolePermission[];
  selectedPermissions: string[];
  onChange?: (permission: string) => void;
  readOnly?: boolean;
}

export interface RoleCardProps {
  role: Role;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
  onViewPermissions: (role: Role) => void;
}

export interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

export interface RoleFormData {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
}
