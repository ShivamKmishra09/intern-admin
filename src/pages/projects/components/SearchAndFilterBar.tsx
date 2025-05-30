import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ProjectPrimaryStatus } from "@/constraints/enums/core-enums";
import { Dropdown } from "@trumio/trumio-design-system";

// Search and Filter Component
const SearchAndFilterBar: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  // updatedAtSort: boolean;
  // setUpdatedAtSort: (sort: boolean) => void;
}> = ({
  searchQuery,
  setSearchQuery,
  setStatusFilter,
  // updatedAtSort,
  // setUpdatedAtSort,
}) => {
  return (
    <Card className="mb-2 border-none shadow-none py-0">
      {/* <CardHeader className="pb-0">
        <h2 className="text-lg font-semibold">Search & Filter</h2>
      </CardHeader> */}
      <CardContent className="p-2">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow pt-6">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-4 text-gray-400"
              size={18}
            />
            <Input
              placeholder="Search projects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 pb-10">
            <div className="w-48">
              <Dropdown
                label="Status"
                options={[
                  { label: "All Statuses", value: "" },
                  { label: "Active", value: ProjectPrimaryStatus.ACTIVE },
                  { label: "Completed", value: ProjectPrimaryStatus.COMPLETED },
                  { label: "Draft", value: ProjectPrimaryStatus.DRAFT },
                  { label: "Open", value: ProjectPrimaryStatus.OPEN },
                  { label: "On Going", value: ProjectPrimaryStatus.ON_GOING },
                  { label: "Closed", value: ProjectPrimaryStatus.CLOSED },
                  {
                    label: "Terminated",
                    value: ProjectPrimaryStatus.TERMINATED,
                  },
                  { label: "Withdrawn", value: ProjectPrimaryStatus.WITHDRAWN },
                  {
                    label: "To Be Listed",
                    value: ProjectPrimaryStatus.TO_BE_LISTED,
                  },
                  { label: "Expired", value: ProjectPrimaryStatus.EXPIRED },
                  { label: "In Review", value: ProjectPrimaryStatus.IN_REVIEW },
                ]}
                placeholder="Filter by status"
                onChange={(selected) => {
                  if (Array.isArray(selected)) {
                    setStatusFilter(selected[0]?.value || "");
                  } else {
                    setStatusFilter(selected?.value || "");
                  }
                }}
              />
            </div>
            {/* <div className="flex items-center gap-2">
              <Toggle
                checked={updatedAtSort}
                onClick={() => setUpdatedAtSort(!updatedAtSort)}
                // labelClassName="data-[state=on]:bg-primary"
              />

              <span className="text-sm text-gray-600">Recently Updated</span>
            </div> */}
            {/* <Button
              variant="default"
              className="flex items-center gap-2"
              onClick={handleApplyFilters}
            >
              <Filter size={16} />
              Apply Filters
            </Button> */}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchAndFilterBar;
