import { Database } from "lucide-react";
// Context Banner Component
const ContextBanner: React.FC = () => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card">
      <div className="flex items-center">
        <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
          <Database size={16} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Tenant Management</h2>
          <p className="text-sm text-gray-500">
            Manage all tenants across the platform
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContextBanner;
