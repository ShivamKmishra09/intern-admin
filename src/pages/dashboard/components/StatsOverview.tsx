import React, { useEffect, useState } from "react";
import { StatData } from "@/constraints/types/dashboard-types";
import StatCard from "../../../components/common/cards/StatCard";
import { getDashboardStatsService } from "@/services/dashboard-service";
import { BoxSkeleton } from "@trumio/trumio-design-system";

const StatsOverview: React.FC = () => {
  const [stats, setStats] = useState<StatData[] | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const stats = await getDashboardStatsService();
        setStats(stats);
      } catch (error) {
        // Fail silently
        console.error("Error fetching stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="bg-white shadow-card border-grey-border rounded-lg"
          >
            <div className="p-4">
              <BoxSkeleton className="h-4 w-24 mb-2" />
              <BoxSkeleton className="h-8 w-16" />
              <BoxSkeleton className="h-3 w-32 mt-2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return null;
  }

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
export default StatsOverview;
