import React from "react";
import { StatsOverviewProps } from "@/constraints/types/dashboard-types";
import StatCard from "../../../components/common/cards/StatCard";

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
export default StatsOverview;
