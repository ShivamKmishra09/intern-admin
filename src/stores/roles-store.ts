import { create } from "zustand";
import { RoleState, Roles, RoleStore } from "@/constraints/types/core-types";
import { populateRolesAction } from "@/actions/core-actions";

const defaultInitialState: RoleState = {
  roles: [] as Roles[],
  isRolesLoading: false,
};

export const useRoleStore = create<RoleStore>((set, get) => ({
  ...defaultInitialState,
  populateRoles: (options?: { force?: boolean }) => {
    populateRolesAction(set, get, options);
  },
  resetStore: () => set({ ...defaultInitialState }),
}));
