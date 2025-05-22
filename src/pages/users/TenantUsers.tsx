import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  User,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TenantUser } from "@/constraints/types/core-types";
import { mockTenantUsers } from "@/mocks/core-mocks";

// Context Banner Component
interface ContextBannerProps {
  selectedTenant: any;
}

const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card">
      <div className="flex items-center">
        {!selectedTenant ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            <UserPlus size={16} />
          </div>
        ) : (
          <div className="mr-3">
            <GenericAvatar
              imageUri={selectedTenant?.logo}
              name={selectedTenant?.name}
              size="lg"
            />
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold">
            {!selectedTenant
              ? "Tenant User Management"
              : `${selectedTenant?.name} Users`}
          </h2>
          <p className="text-sm text-gray-500">
            {!selectedTenant
              ? "Managing tenant users"
              : `Managing users for ${selectedTenant.name}`}
          </p>
        </div>
      </div>
    </div>
  );
};

function TenantUsers() {
  const [users, _setUsers] = useState<TenantUser[]>(mockTenantUsers);
  const [searchTerm, setSearchTerm] = useState("");

  const tenants = useCoreStore((state) => state.tenants);
  // const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
    // In a real application, you would fetch users here
  }, [populateTenants]);

  const userDetails = useCoreStore((state) => state.userDetails);

  const selectedTenant =
    tenants.length > 0 && userDetails.selectedTenantId
      ? tenants.find((tenant) => tenant.id === userDetails.selectedTenantId) ||
        null
      : null;

  const filteredUsers = users.filter(
    (user) =>
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.accountStatus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp: number) => {
    return formatEpochToHumanReadable(timestamp);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-500";
      case "INACTIVE":
        return "bg-yellow-500";
      case "SIGN_UP":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Context Banner */}
          <ContextBanner selectedTenant={selectedTenant} />

          {/* Users Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Tenant Users</CardTitle>
              </div>
              <CardDescription>
                {selectedTenant
                  ? `Manage users for ${selectedTenant?.name}`
                  : "Manage tenant users"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and Filter */}
              <div className="flex items-center mb-4">
                <div className="relative flex-1">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    placeholder="Search users..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {filteredUsers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredUsers.map((user) => (
                    <Card
                      key={user.id}
                      className="bg-white overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <CardHeader className="p-4 pb-2 border-b border-gray-100">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="bg-primary/10 rounded-full p-2">
                              <User size={18} className="text-primary" />
                            </div>
                            <div>
                              <h3 className="font-medium text-base truncate max-w-[180px]">
                                {user.email}
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                {user.userType}
                              </p>
                            </div>
                          </div>
                          <Badge
                            className={`${getStatusBadgeColor(user.accountStatus)}`}
                          >
                            {user.accountStatus}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-3">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="flex items-start gap-2">
                            <Calendar
                              size={16}
                              className="text-gray-400 mt-0.5"
                            />
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Created
                              </p>
                              <p>{formatDate(user.createdAt)}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <User size={16} className="text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Checkpoint
                              </p>
                              <p>{user.checkpoint}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <p className="text-xs text-muted-foreground mb-2">
                            Verification Status
                          </p>
                          <div className="flex gap-3">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center gap-1">
                                    <Mail size={14} className="text-gray-500" />
                                    {user.emailVerified ? (
                                      <CheckCircle
                                        size={16}
                                        className="text-green-500"
                                      />
                                    ) : (
                                      <XCircle
                                        size={16}
                                        className="text-red-500"
                                      />
                                    )}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>
                                    Email:{" "}
                                    {user.emailVerified
                                      ? "Verified"
                                      : "Not Verified"}
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center gap-1">
                                    <Phone
                                      size={14}
                                      className="text-gray-500"
                                    />
                                    {user.phoneVerified ? (
                                      <CheckCircle
                                        size={16}
                                        className="text-green-500"
                                      />
                                    ) : (
                                      <XCircle
                                        size={16}
                                        className="text-red-500"
                                      />
                                    )}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>
                                    Phone:{" "}
                                    {user.phoneVerified
                                      ? "Verified"
                                      : "Not Verified"}
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="p-3 pt-0 flex justify-end gap-2">
                        <PermissionWrapper allowedPermissions={["users.read"]}>
                          <Button variant="secondary" size="sm">
                            Details
                          </Button>
                        </PermissionWrapper>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-muted-foreground">
                    No users found matching your search criteria
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

export default TenantUsers;
