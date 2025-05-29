import React from "react";
import { Search, X } from "lucide-react";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Input } from "@/components/ui/input";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { PullRequestFilterProps } from "@/constraints/types/project-details-types";

const PullRequestFilter: React.FC<PullRequestFilterProps> = ({
  searchTerm,
  setSearchTerm,
  // filterAuthor,
  // setFilterAuthor,
  // uniqueAuthors,
  // clearFilters,
}) => {
  return (
    <div className="flex items-center gap-2 w-full sm:w-auto">
      <div className="relative flex-grow">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="text"
          placeholder="Search PRs..."
          className="pl-8 h-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            className="absolute right-2 top-2.5"
            onClick={() => setSearchTerm("")}
          >
            <X size={16} className="text-gray-500 hover:text-gray-700" />
          </button>
        )}
      </div>

      {/* <DropdownMenu>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <SecondaryButton
                  className={`h-9 px-3 ${
                    filterAuthor
                      ? "bg-blue-50 text-primary-dark border-blue-200"
                      : ""
                  }`}
                >
                  <Filter size={16} />
                  {filterAuthor ? (
                    <span className="ml-1 max-w-[80px] truncate">
                      {filterAuthor}
                    </span>
                  ) : null}
                </SecondaryButton>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>Filter by author</TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <DropdownMenuContent align="end">
          {uniqueAuthors.map((author) => (
            <DropdownMenuItem
              key={author}
              onClick={() => setFilterAuthor(author)}
              className="flex items-center gap-2"
            >
              <GenericAvatar name={author} size="xs" className="h-5 w-5" />
              {author}
            </DropdownMenuItem>
          ))}
          {filterAuthor && (
            <>
              <hr className="my-1" />
              <DropdownMenuItem onClick={clearFilters}>
                Clear filters
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu> */}
    </div>
  );
};

export default PullRequestFilter;
