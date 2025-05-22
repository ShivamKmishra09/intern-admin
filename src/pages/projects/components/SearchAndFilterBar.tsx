import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter, Search } from "lucide-react";
import { ProjectPrimaryStatus } from "@/constraints/enums/core-enums";

// Search and Filter Component
const SearchAndFilterBar: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  // updatedAtSort: boolean;
  // setUpdatedAtSort: (sort: boolean) => void;
  setApplyFilter: (apply: boolean) => void;
}> = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  // updatedAtSort,
  // setUpdatedAtSort,
  setApplyFilter,
}) => {
  const handleApplyFilters = () => {
    setApplyFilter(true);
  };
  return (
    <Card className="mb-2 border-none shadow-none py-0">
      {/* <CardHeader className="pb-0">
        <h2 className="text-lg font-semibold">Search & Filter</h2>
      </CardHeader> */}
      <CardContent className="p-2">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <Input
              placeholder="Search projects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <div className="w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.ACTIVE}>
                    Active
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.COMPLETED}>
                    Completed
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.DRAFT}>
                    Draft
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.OPEN}>
                    Open
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.ON_GOING}>
                    On Going
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.CLOSED}>
                    Closed
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.TERMINATED}>
                    Terminated
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.WITHDRAWN}>
                    Withdrawn
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.TO_BE_LISTED}>
                    To Be Listed
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.EXPIRED}>
                    Expired
                  </SelectItem>
                  <SelectItem value={ProjectPrimaryStatus.IN_REVIEW}>
                    In Review
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* <div className="flex items-center gap-2">
              <Toggle
                checked={updatedAtSort}
                onClick={() => setUpdatedAtSort(!updatedAtSort)}
                // labelClassName="data-[state=on]:bg-primary"
              />

              <span className="text-sm text-gray-600">Recently Updated</span>
            </div> */}
            <Button
              variant="default"
              className="flex items-center gap-2"
              onClick={handleApplyFilters}
            >
              <Filter size={16} />
              Apply Filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchAndFilterBar;
