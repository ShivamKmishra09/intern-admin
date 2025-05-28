import React from "react";

interface ScoreCardProps {
  label: string;
  value: number | string;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ label, value }) => (
  <div className="bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-lg font-semibold">{value}</p>
  </div>
);

export default ScoreCard;
