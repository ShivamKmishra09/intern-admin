import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCoreStore } from "@/stores/core-store";
import TenantRow from "../TenantRow";

const TenantsManagement: React.FC = () => {
  const tenants = useCoreStore((state) => state.tenants);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tenant Management</CardTitle>
        <CardDescription>
          View and manage all tenant organizations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Tenant
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Users
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Created
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <TenantRow key={tenant.orgSlugId} tenant={tenant} />
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TenantsManagement;
