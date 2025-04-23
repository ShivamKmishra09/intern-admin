import React, { useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Activity, Shield } from "react-feather";
import { TenantDetails } from "@/constraints/types/core-types";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { globalStatsData, tenantStatsData } from "@/mocks/dashboard-mocks";
import {
  StatData,
  StatChange,
  StatsOverviewProps,
  ContextBannerProps,
  ActivityItemProps,
  TenantRowProps,
  TabItem,
} from "@/constraints/types/dashboard-types";
import { getTextByRoles } from "@/utils/core-utils";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";

// Stats Card Component
interface StatCardProps {
  title: string;
  value: number;
  change: StatChange;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-gray-500 mt-1">
          <span
            className={change.isPositive ? "text-green-500" : "text-red-500"}
          >
            {change.isPositive ? "↑" : "↓"} {change.value}
          </span>{" "}
          from last month
        </p>
      </CardContent>
    </Card>
  );
};

// Stats Overview Component
const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
        />
      ))}
    </div>
  );
};

// Context Banner Component
const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  const userDetails = useCoreStore((state) => state.userDetails);
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex items-center justify-between">
      <div className="flex items-center">
        {!selectedTenant ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            <Shield size={16} />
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
              ? getTextByRoles(userDetails.roles)
              : selectedTenant?.name}
          </h2>
          <p className="text-sm text-gray-500">
            {!selectedTenant ? "Role" : `Tenant ID: ${selectedTenant.id}`}
          </p>
        </div>
      </div>
      {selectedTenant && (
        <Badge variant="outline" className="ml-2">
          Active
        </Badge>
      )}
    </div>
  );
};

// Activity Item Component
const ActivityItem: React.FC<ActivityItemProps> = () => {
  return (
    <div className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
      <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center text-primary-dark mr-3">
        <Activity size={16} />
      </div>
      <div>
        <p className="text-sm font-medium">New tenant onboarded</p>
        <p className="text-xs text-gray-500">2 hours ago</p>
      </div>
    </div>
  );
};

// Tenant Table Row Component
const TenantRow: React.FC<TenantRowProps> = ({ tenant }) => {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 px-4">
        <div className="flex items-center">
          <div className="mr-2">
            <GenericAvatar
              imageUri={tenant.logo}
              name={tenant.name}
              size="sm"
            />
          </div>
          <span>{tenant.name}</span>
        </div>
      </td>
      <td className="py-3 px-4">
        <Badge
          variant="outline"
          className="bg-green-50 text-green-700 border-green-200"
        >
          Active
        </Badge>
      </td>
      <td className="py-3 px-4">{Math.floor(Math.random() * 100) + 10}</td>
      <td className="py-3 px-4">Jan 12, 2023</td>
      <td className="py-3 px-4">
        <SecondaryButton onClick={(e) => console.log("Manage tenant", e)}>
          Manage
        </SecondaryButton>
      </td>
    </tr>
  );
};

// Tab Content Components
const SystemOverview: React.FC = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>System Overview</CardTitle>
        <CardDescription>
          Key metrics and performance indicators
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
          <p className="text-gray-500">Chart visualization would go here</p>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest system events</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <ActivityItem key={item} id={item} />
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);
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
                <TenantRow key={tenant.id} tenant={tenant} />
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

const UserManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>User Management</CardTitle>
      <CardDescription>
        View and manage all users across tenants
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">User management interface would go here</p>
      </div>
    </CardContent>
  </Card>
);

const ActivityLog: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>System Activity</CardTitle>
      <CardDescription>
        Monitor all system activities and events
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">Activity log would go here</p>
      </div>
    </CardContent>
  </Card>
);

const ProjectsManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>Projects</CardTitle>
      <CardDescription>View and manage all projects</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">
          Projects management interface would go here
        </p>
      </div>
    </CardContent>
  </Card>
);

const TalentsManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>Talents Management</CardTitle>
      <CardDescription>View and manage all talents</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">
          Talents management interface would go here
        </p>
      </div>
    </CardContent>
  </Card>
);

const ClientsManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>Clients Management</CardTitle>
      <CardDescription>View and manage all clients</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">
          Clients management interface would go here
        </p>
      </div>
    </CardContent>
  </Card>
);

// Tab configuration
const globalTabItems: TabItem[] = [
  { value: "overview", label: "Overview", component: SystemOverview },
  { value: "tenants", label: "Tenants", component: TenantsManagement },
  { value: "users", label: "Users", component: UserManagement },
  { value: "activity", label: "Activity", component: ActivityLog },
];

const tenantTabItems: TabItem[] = [
  { value: "overview", label: "Overview", component: SystemOverview },
  { value: "projects", label: "Projects", component: ProjectsManagement },
  { value: "talents", label: "Talents", component: TalentsManagement },
  { value: "clients", label: "Clients", component: ClientsManagement },
  { value: "activity", label: "Activity", component: ActivityLog },
];

// Main Dashboard Component
const Dashboard: React.FC = () => {
  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  const selectedTenant =
    currentTenantIndex !== null ? tenants[currentTenantIndex] : null;

  const isUserContext = currentTenantIndex === null;
  const statsData = isUserContext ? globalStatsData : tenantStatsData;
  const tabItems = isUserContext ? globalTabItems : tenantTabItems;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6">
          <ContextBanner selectedTenant={selectedTenant} />
          <StatsOverview stats={statsData} />

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-4">
              {tabItems.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabItems.map((tab) => (
              <TabsContent key={tab.value} value={tab.value}>
                <tab.component />
              </TabsContent>
            ))}
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
