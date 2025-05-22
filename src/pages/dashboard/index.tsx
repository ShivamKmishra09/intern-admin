import React, { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCoreStore } from "@/stores/core-store";
import { globalStatsData, tenantStatsData } from "@/mocks/dashboard-mocks";
import {
  globalTabItems,
  tenantTabItems,
} from "./components/tab-content/TabConfiguration.tsx";
import StatsOverview from "./components/StatsOverview";
import ContextBanner from "../../components/common/cards/ContextBanner.tsx";

const Dashboard: React.FC = () => {
  const tenants = useCoreStore((state) => state.tenants);
  const userDetails = useCoreStore((state) => state.userDetails);
  // const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  const selectedTenant =
    tenants.length > 0 && userDetails.selectedTenantId
      ? tenants.find((tenant) => tenant.id === userDetails.selectedTenantId) ||
        null
      : null;

  const isUserContext = userDetails.selectedTenantId === null;
  const statsData = isUserContext ? globalStatsData : tenantStatsData;
  const tabItems = isUserContext ? globalTabItems : tenantTabItems;

  return (
    <div className="min-h-screen bg-gray-50">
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
