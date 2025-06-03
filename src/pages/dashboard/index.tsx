import React, { useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
import { globalStatsData, tenantStatsData } from "@/mocks/dashboard-mocks";
import StatsOverview from "./components/StatsOverview";
import ContextBanner from "../../components/common/cards/ContextBanner.tsx";
import SystemOverview from "./components/tab-content/SystemOverview.tsx";

const Dashboard: React.FC = () => {
  const userDetails = useCoreStore((state) => state.userDetails);
  // const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  const selectedTenant = userDetails.selectedTenant;

  const isUserContext = userDetails.selectedTenant === null;
  const statsData = isUserContext ? globalStatsData : tenantStatsData;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6">
          <ContextBanner selectedTenant={selectedTenant} />
          <StatsOverview stats={statsData} />
          <SystemOverview />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
