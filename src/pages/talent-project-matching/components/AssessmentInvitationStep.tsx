import React, { useState, useEffect, useMemo } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import {
  Mail,
  Send,
  CheckCircle,
  AlertTriangle,
  Clock,
  CheckSquare,
  Filter,
  X,
  Search,
  Loader2,
  ChevronRight,
  ChevronDown,
  Users,
} from "lucide-react";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Talent {
  id: number;
  name: string;
  email: string;
  status: "pending" | "invited" | "completed";
}

interface AssessmentInvitationStepProps {
  talents: Talent[];
  onInvite: (talentIds: number[]) => void;
  onCompletionStatusChange: (isCompleted: boolean) => void;
  onNext: () => void;
}

const AssessmentInvitationStep: React.FC<AssessmentInvitationStepProps> = ({
  talents: initialTalents,
  onInvite,
  onCompletionStatusChange,
  onNext,
}) => {
  const [talents, setTalents] = useState<Talent[]>(initialTalents);
  const [selectedTalents, setSelectedTalents] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "invited" | "completed"
  >("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const pendingTalents = useMemo(
    () => talents.filter((talent) => talent.status === "pending"),
    [talents]
  );

  const invitedTalents = useMemo(
    () => talents.filter((talent) => talent.status === "invited"),
    [talents]
  );

  const completedTalents = useMemo(
    () => talents.filter((talent) => talent.status === "completed"),
    [talents]
  );

  // Check if all talents have completed their assessment
  useEffect(() => {
    const allCompleted = talents.every(
      (talent) => talent.status === "completed"
    );
    onCompletionStatusChange(allCompleted);
  }, [talents, onCompletionStatusChange]);

  const filteredTalents = useMemo(() => {
    let filtered = talents;

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((talent) => talent.status === statusFilter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (talent) =>
          talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          talent.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [talents, searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredTalents.length / itemsPerPage);
  const paginatedTalents = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTalents.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTalents, currentPage]);

  const handleSelectAll = () => {
    const currentPageTalentIds = paginatedTalents
      .filter((talent) => talent.status === "pending")
      .map((talent) => talent.id);

    if (currentPageTalentIds.every((id) => selectedTalents.includes(id))) {
      // Deselect all on current page
      setSelectedTalents((prev) =>
        prev.filter((id) => !currentPageTalentIds.includes(id))
      );
    } else {
      // Select all on current page
      const newSelected = [...selectedTalents];
      currentPageTalentIds.forEach((id) => {
        if (!newSelected.includes(id)) {
          newSelected.push(id);
        }
      });
      setSelectedTalents(newSelected);
    }
  };

  const handleSelectTalent = (talentId: number) => {
    setSelectedTalents((prev) =>
      prev.includes(talentId)
        ? prev.filter((id) => id !== talentId)
        : [...prev, talentId]
    );
  };

  const getStatusBadge = (status: Talent["status"]) => {
    switch (status) {
      case "invited":
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
                  <Clock size={14} /> Invited
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Assessment invitation sent</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      case "completed":
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                  <CheckSquare size={14} /> Completed
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Assessment completed</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      default:
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Badge className="bg-gray-100 text-gray-800 flex items-center gap-1">
                  <Mail size={14} /> Pending
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Awaiting invitation</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
    }
  };

  const handleInvite = async () => {
    setIsSending(true);
    setProgress(0);

    // Simulate sending invitations with progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSending(false);

          // Update local state to move selected talents to invited status
          setTalents((prevTalents) =>
            prevTalents.map((talent) =>
              selectedTalents.includes(talent.id)
                ? { ...talent, status: "invited" }
                : talent
            )
          );

          // Clear selection
          setSelectedTalents([]);

          // Notify parent component
          onInvite(selectedTalents);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleSearch = (value: string) => {
    setIsSearching(true);
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page on search
    // Simulate search delay
    setTimeout(() => setIsSearching(false), 300);
  };

  const handleBulkInvite = () => {
    // Select all pending talents
    const pendingIds = pendingTalents.map((talent) => talent.id);
    setSelectedTalents(pendingIds);
  };

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="text-primary" size={20} />
          Invite Talents for Assessment
        </CardTitle>
        <CardDescription>
          Select talents to invite for technical assessment on our partner
          platform
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div
            className={`bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer ${statusFilter === "all" ? "ring-2 ring-primary" : ""}`}
            onClick={() => setStatusFilter("all")}
          >
            <div className="text-sm text-gray-500">All</div>
            <div className="text-2xl font-semibold">{talents.length}</div>
          </div>
          <div
            className={`bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer ${statusFilter === "pending" ? "ring-2 ring-primary" : ""}`}
            onClick={() => setStatusFilter("pending")}
          >
            <div className="text-sm text-gray-500">Pending</div>
            <div className="text-2xl font-semibold">
              {pendingTalents.length}
            </div>
          </div>
          <div
            className={`bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer ${statusFilter === "invited" ? "ring-2 ring-primary" : ""}`}
            onClick={() => setStatusFilter("invited")}
          >
            <div className="text-sm text-blue-500">Invited</div>
            <div className="text-2xl font-semibold text-blue-600">
              {invitedTalents.length}
            </div>
          </div>
          <div
            className={`bg-green-50 p-4 rounded-lg hover:bg-green-100 transition-colors cursor-pointer ${statusFilter === "completed" ? "ring-2 ring-primary" : ""}`}
            onClick={() => setStatusFilter("completed")}
          >
            <div className="text-sm text-green-500">Completed</div>
            <div className="text-2xl font-semibold text-green-600">
              {completedTalents.length}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[250px]">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
                onClick={() => handleSearch("")}
              >
                <X size={14} />
              </Button>
            )}
            {isSearching && (
              <Loader2
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 animate-spin"
                size={16}
              />
            )}
          </div>

          <div className="flex gap-2 flex-wrap">
            {pendingTalents.length > 0 && (
              <Button
                variant="outline"
                onClick={handleBulkInvite}
                className="whitespace-nowrap"
              >
                <Users size={16} className="mr-2" /> Bulk Select All Pending
              </Button>
            )}

            {paginatedTalents.some((t) => t.status === "pending") && (
              <Button
                variant="outline"
                onClick={handleSelectAll}
                className="whitespace-nowrap"
              >
                {paginatedTalents
                  .filter((t) => t.status === "pending")
                  .every((t) => selectedTalents.includes(t.id))
                  ? "Deselect Page"
                  : "Select Page"}
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm text-gray-500 border-b">
              <div className="col-span-1"></div>
              <div className="col-span-4">Name</div>
              <div className="col-span-5">Email</div>
              <div className="col-span-2">Status</div>
            </div>

            <ScrollArea className="h-[400px]">
              {paginatedTalents.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No talents found matching your criteria
                </div>
              ) : (
                paginatedTalents.map((talent) => (
                  <div
                    key={talent.id}
                    className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors border-b last:border-b-0 items-center"
                  >
                    <div className="col-span-1">
                      {talent.status === "pending" && (
                        <div className="flex items-center justify-center">
                          <Checkbox
                            checked={selectedTalents.includes(talent.id)}
                            onCheckedChange={() =>
                              handleSelectTalent(talent.id)
                            }
                            className="h-5 w-5 text-white rounded-sm border-2 border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-colors focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                      )}
                    </div>
                    <div className="col-span-4 font-medium truncate">
                      {talent.name}
                    </div>
                    <div className="col-span-5 text-sm text-gray-500 truncate">
                      {talent.email}
                    </div>
                    <div className="col-span-2">
                      {getStatusBadge(talent.status)}
                    </div>
                  </div>
                ))
              )}
            </ScrollArea>

            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center p-4 border-t">
                <div className="text-sm text-gray-500">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                  {Math.min(currentPage * itemsPerPage, filteredTalents.length)}{" "}
                  of {filteredTalents.length} talents
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      // Show pages around current page
                      let pageToShow;
                      if (totalPages <= 5) {
                        pageToShow = i + 1;
                      } else if (currentPage <= 3) {
                        pageToShow = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageToShow = totalPages - 4 + i;
                      } else {
                        pageToShow = currentPage - 2 + i;
                      }

                      return (
                        <Button
                          key={pageToShow}
                          variant={
                            currentPage === pageToShow ? "default" : "outline"
                          }
                          size="sm"
                          className="w-8 h-8 p-0"
                          onClick={() => setCurrentPage(pageToShow)}
                        >
                          {pageToShow}
                        </Button>
                      );
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {isSending && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>
                Sending invitations to {selectedTalents.length} talents...
              </span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {selectedTalents.length > 0 && !isSending && (
          <Alert>
            <CheckCircle className="text-green-600" size={16} />
            <AlertTitle>Ready to Invite</AlertTitle>
            <AlertDescription>
              {selectedTalents.length} talent(s) selected for assessment
              invitation
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {selectedTalents.length > 0 && (
          <PrimaryButton
            onClick={handleInvite}
            disabled={isSending}
            className="flex items-center gap-2"
          >
            {isSending ? (
              <>
                <Loader2 className="animate-spin" size={16} /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send {selectedTalents.length} Invitation
                {selectedTalents.length !== 1 ? "s" : ""}
              </>
            )}
          </PrimaryButton>
        )}

        {(invitedTalents.length > 0 || completedTalents.length > 0) && (
          <PrimaryButton
            onClick={onNext}
            // disabled={!talents.every(t => t.status === "completed")}
            className="flex items-center gap-2 ml-auto"
          >
            Continue <ChevronRight size={16} />
          </PrimaryButton>
        )}
      </CardFooter>
    </Card>
  );
};

export default AssessmentInvitationStep;
