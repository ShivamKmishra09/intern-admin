import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
import { Toggle } from "@trumio/trumio-design-system";

// Search and Filter Component
const SearchAndFilterBar: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  orgSlugId: string;
  setOrgSlugId: (id: string) => void;
  updatedAtSort: boolean;
  setUpdatedAtSort: (sort: boolean) => void;
  setApplyFilter: (apply: boolean) => void;
}> = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  orgSlugId,
  setOrgSlugId,
  updatedAtSort,
  setUpdatedAtSort,
  setApplyFilter,
}) => {
  const handleApplyFilters = () => {
    setApplyFilter(true);
  };
  return (
    <Card className="mb-2 border-none shadow-none">
      <CardHeader className="pb-0">
        <h2 className="text-lg font-semibold">Search & Filter</h2>
      </CardHeader>
      <CardContent className="p-6">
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
          <Input
            placeholder="Search by Org Slug ID"
            value={orgSlugId}
            onChange={(e) => setOrgSlugId(e.target.value)}
            className="w-48"
          />
          <div className="flex gap-2">
            <div className="w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="OPEN">Open</SelectItem>
                  <SelectItem value="ON_GOING">On Going</SelectItem>
                  <SelectItem value="CLOSED">Closed</SelectItem>
                  <SelectItem value="TERMINATED">Terminated</SelectItem>
                  <SelectItem value="WITHDRAWN">Withdrawn</SelectItem>
                  <SelectItem value="TO_BE_LISTED">To Be Listed</SelectItem>
                  <SelectItem value="EXPIRED">Expired</SelectItem>
                  <SelectItem value="IN_REVIEW">In Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Toggle
                checked={updatedAtSort}
                onClick={() => setUpdatedAtSort(!updatedAtSort)}
                // labelClassName="data-[state=on]:bg-primary"
              />

              <span className="text-sm text-gray-600">Recently Updated</span>
            </div>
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
