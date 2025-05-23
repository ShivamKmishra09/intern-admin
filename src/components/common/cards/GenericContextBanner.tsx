import React from "react";

interface GenericContextBannerProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  className?: string;
}

const GenericContextBanner: React.FC<GenericContextBannerProps> = ({
  icon,
  title,
  description,
  className = "",
}) => (
  <div
    className={`bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card ${className}`}
  >
    <div className="flex items-center">
      <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
        {icon}
      </div>
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
    </div>
  </div>
);

export default GenericContextBanner;
