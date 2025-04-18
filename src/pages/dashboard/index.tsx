import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Briefcase,
  Settings,
  Activity,
  BarChart2,
  Bell,
  Calendar,
  HelpCircle,
  Search,
  Menu,
} from "react-feather";
import { TenantDetails } from "@/constraints/types/core-types";
import { mockTenants } from "@/mocks/core-mocks";
import Navbar from "@/components/common/navbar";

// Mock data for stats
const statsData = {
  users: 1248,
  activeUsers: 946,
  tenants: 24,
  activeTenants: 22,
};

// Header Component
interface HeaderProps {
  toggleMobileMenu: () => void;
}

// Sidebar Component
interface SidebarProps {
  isOpen: boolean;
  selectedTenant: string;
  onTenantChange: (value: string) => void;
  tenants: TenantDetails[];
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  selectedTenant,
  onTenantChange,
  tenants,
}) => {
  return (
    <aside
      className={`${isOpen ? "block" : "hidden"} md:block w-full md:w-64 bg-white border-r border-gray-200 h-[calc(100vh-64px)] md:sticky top-16 overflow-y-auto`}
    >
      <div className="p-4">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Context
          </label>
          <Select value={selectedTenant} onValueChange={onTenantChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select tenant" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">
                <div className="flex items-center">
                  <div className="h-6 w-6 rounded-full bg-gray-800 flex items-center justify-center text-white mr-2">
                    A
                  </div>
                  Admin (Global)
                </div>
              </SelectItem>
              {tenants.map((tenant) => (
                <SelectItem key={tenant.id} value={tenant.id}>
                  <div className="flex items-center">
                    <Avatar className="h-6 w-6 mr-2">
                      <AvatarImage src={tenant.logo} alt={tenant.name} />
                      <AvatarFallback>{tenant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {tenant.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <nav className="space-y-1">
          <Button variant="ghost" className="w-full justify-start">
            <BarChart2 size={18} className="mr-2" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Users size={18} className="mr-2" />
            Users
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Briefcase size={18} className="mr-2" />
            Tenants
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Calendar size={18} className="mr-2" />
            Schedule
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Activity size={18} className="mr-2" />
            Activity
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Settings size={18} className="mr-2" />
            Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <HelpCircle size={18} className="mr-2" />
            Help & Support
          </Button>
        </nav>
      </div>
    </aside>
  );
};

// Context Banner Component
interface ContextBannerProps {
  selectedTenant: string;
  tenants: TenantDetails[];
}

const ContextBanner: React.FC<ContextBannerProps> = ({
  selectedTenant,
  tenants,
}) => {
  const currentTenant = tenants.find((t) => t.id === selectedTenant);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex items-center justify-between">
      <div className="flex items-center">
        {selectedTenant === "admin" ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            A
          </div>
        ) : (
          <Avatar className="h-10 w-10 mr-3">
            <AvatarImage src={currentTenant?.logo} alt={currentTenant?.name} />
            <AvatarFallback>{currentTenant?.name.charAt(0)}</AvatarFallback>
          </Avatar>
        )}
        <div>
          <h2 className="text-lg font-semibold">
            {selectedTenant === "admin"
              ? "Admin (Global Context)"
              : currentTenant?.name}
          </h2>
          <p className="text-sm text-gray-500">
            {selectedTenant === "admin"
              ? "Managing all tenants"
              : `Tenant ID: ${selectedTenant}`}
          </p>
        </div>
      </div>
      {selectedTenant !== "admin" && (
        <Badge variant="outline" className="ml-2">
          Active
        </Badge>
      )}
    </div>
  );
};

// Stats Card Component
interface StatCardProps {
  title: string;
  value: number;
  change: {
    value: string;
    isPositive: boolean;
  };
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
interface StatsOverviewProps {
  stats: {
    users: number;
    activeUsers: number;
    tenants: number;
    activeTenants: number;
  };
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard
        title="Total Users"
        value={stats.users}
        change={{ value: "12%", isPositive: true }}
      />
      <StatCard
        title="Active Users"
        value={stats.activeUsers}
        change={{ value: "8%", isPositive: true }}
      />
      <StatCard
        title="Total Tenants"
        value={stats.tenants}
        change={{ value: "4%", isPositive: true }}
      />
      <StatCard
        title="Active Tenants"
        value={stats.activeTenants}
        change={{ value: "2%", isPositive: false }}
      />
    </div>
  );
};

// Activity Item Component
interface ActivityItemProps {
  id: number;
}

const ActivityItem: React.FC<ActivityItemProps> = ({ id }) => {
  return (
    <div className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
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
interface TenantRowProps {
  tenant: TenantDetails;
}

const TenantRow: React.FC<TenantRowProps> = ({ tenant }) => {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 px-4">
        <div className="flex items-center">
          <Avatar className="h-8 w-8 mr-2">
            <AvatarImage src={tenant.logo} alt={tenant.name} />
            <AvatarFallback>{tenant.name.charAt(0)}</AvatarFallback>
          </Avatar>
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
        <Button variant="outline" size="sm">
          Manage
        </Button>
      </td>
    </tr>
  );
};

// Main Dashboard Component
const Dashboard: React.FC = () => {
  const [selectedTenant, setSelectedTenant] = useState<string>("admin");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleTenantChange = (value: string) => {
    setSelectedTenant(value);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col md:flex-row">
        <Sidebar
          isOpen={isMobileMenuOpen}
          selectedTenant={selectedTenant}
          onTenantChange={handleTenantChange}
          tenants={mockTenants}
        />

        <main className="flex-1 p-4 md:p-6">
          <ContextBanner
            selectedTenant={selectedTenant}
            tenants={mockTenants}
          />
          <StatsOverview stats={statsData} />

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="tenants">Tenants</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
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
                      <p className="text-gray-500">
                        Chart visualization would go here
                      </p>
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
            </TabsContent>

            <TabsContent value="tenants">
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
                        {mockTenants.map((tenant) => (
                          <TenantRow key={tenant.id} tenant={tenant} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>
                    View and manage all users across tenants
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
                    <p className="text-gray-500">
                      User management interface would go here
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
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
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
