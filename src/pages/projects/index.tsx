import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Flag,
  ChevronRight,
  Github,
  Users,
  Calendar,
  Search,
  Filter,
  Plus,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Types
interface Project {
  id: string;
  name: string;
  description: string;
  primaryStatus: string;
  secondaryStatus: string;
  currentMilestone?: number;
  totalMilestones: number;
  githubRepo: string;
  openPRs: number;
  closedPRs: number;
  teamSize: number;
  createdAt: string;
  updatedAt: string;
  isFavorite?: boolean;
}

interface ProjectListProps {
  searchQuery: string;
  statusFilter: string;
  onlyFavorites?: boolean;
}

// Project Card Component
const ProjectCard: React.FC<{
  project: Project;
  onToggleFavorite: (id: string) => void;
}> = ({ project, onToggleFavorite }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(project.id);
  };

  const statusColors = {
    Active: "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
    "On Hold": "bg-amber-100 text-amber-800",
    Milestone: "bg-purple-100 text-purple-800",
  };

  const priorityColors = {
    "High Priority": "bg-red-50 text-red-700 border-red-200",
    "Medium Priority": "bg-amber-50 text-amber-700 border-amber-200",
    "Low Priority": "bg-green-50 text-green-700 border-green-200",
  };

  return (
    <Card
      className="mb-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleClick}
    >
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-primary mb-1">
                {project.name}
              </h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto"
                      onClick={handleFavoriteClick}
                    >
                      {project.isFavorite ? (
                        <BookmarkCheck size={16} className="text-blue-500" />
                      ) : (
                        <Bookmark
                          size={16}
                          className="text-gray-400 hover:text-blue-500"
                        />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {project.isFavorite
                      ? "Remove from favorites"
                      : "Add to favorites"}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-sm text-gray-600 mb-3">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                className={`flex items-center gap-1 ${statusColors[project.primaryStatus as keyof typeof statusColors]}`}
                variant="outline"
              >
                {project.primaryStatus === "Active" && <Clock size={14} />}
                {project.primaryStatus === "Completed" && (
                  <CheckCircle size={14} />
                )}
                {project.primaryStatus === "On Hold" && (
                  <AlertCircle size={14} />
                )}
                {project.primaryStatus}
              </Badge>

              <Badge
                variant="outline"
                className={`flex items-center gap-1 ${priorityColors[project.secondaryStatus as keyof typeof priorityColors]}`}
              >
                <Flag size={14} />
                {project.secondaryStatus}
              </Badge>

              {project.primaryStatus === "Milestone" && (
                <Badge
                  variant="secondary"
                  className="flex items-center gap-1 bg-purple-100 text-purple-800"
                >
                  Milestone {project.currentMilestone} of{" "}
                  {project.totalMilestones}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center">
            <span className="text-xs text-gray-500 mr-2">
              {new Date(project.updatedAt).toLocaleDateString()}
            </span>
            <ChevronRight className="text-gray-400" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-2">
          <div className="flex items-center gap-2">
            <Github size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">GitHub</p>
              <p className="text-sm font-medium">
                {project.openPRs} open / {project.closedPRs} closed PRs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Team</p>
              <p className="text-sm font-medium">{project.teamSize} members</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Created</p>
              <p className="text-sm font-medium">
                {new Date(project.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Mock data for projects
const mockProjects: Project[] = Array.from({ length: 20 }, (_, i) => ({
  id: `proj-${i + 1}`,
  name: `Project ${i + 1}`,
  description: `This is a description for Project ${i + 1}. It contains details about the project scope and objectives.`,
  primaryStatus:
    i % 4 === 0
      ? "Completed"
      : i % 4 === 1
        ? "Active"
        : i % 4 === 2
          ? "On Hold"
          : "Milestone",
  secondaryStatus:
    i % 3 === 0
      ? "High Priority"
      : i % 3 === 1
        ? "Medium Priority"
        : "Low Priority",
  currentMilestone: i % 4 === 3 ? (Math.floor(i / 2) % 5) + 1 : undefined,
  totalMilestones: 5,
  githubRepo: `github.com/org/project-${i + 1}`,
  openPRs: Math.floor(Math.random() * 10),
  closedPRs: Math.floor(Math.random() * 30) + 5,
  teamSize: Math.floor(Math.random() * 8) + 3,
  createdAt: new Date(
    Date.now() - Math.floor(Math.random() * 10000000000)
  ).toISOString(),
  updatedAt: new Date(
    Date.now() - Math.floor(Math.random() * 1000000000)
  ).toISOString(),
  isFavorite: i % 5 === 0,
}));

// Project List Component
const ProjectList: React.FC<ProjectListProps> = ({
  searchQuery,
  statusFilter,
  onlyFavorites = false,
}) => {
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(mockProjects.filter((p) => p.isFavorite).map((p) => p.id))
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  // Function to load more projects (simulated pagination)
  const loadMoreProjects = async (page: number, pageSize: number) => {
    // Filter projects based on search query and status filter
    const filteredProjects = mockProjects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || project.primaryStatus === statusFilter;

      const matchesFavorites = !onlyFavorites || favorites.has(project.id);

      return matchesSearch && matchesStatus && matchesFavorites;
    });

    // Simulate API pagination
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedProjects = filteredProjects.slice(startIndex, endIndex);

    // Add favorite status to projects
    const projectsWithFavorites = paginatedProjects.map((project) => ({
      ...project,
      isFavorite: favorites.has(project.id),
    }));

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      data: projectsWithFavorites,
      metadata: {
        currentPage: page,
        pageSize,
        totalRecords: filteredProjects.length,
        hasNextPage: endIndex < filteredProjects.length,
      },
    };
  };

  return (
    <PaginatedList
      renderItem={(project: Project) => (
        <ProjectCard project={project} onToggleFavorite={toggleFavorite} />
      )}
      loadMore={loadMoreProjects}
      pageSize={5}
      className="space-y-4"
    />
  );
};

// Skeleton loader for project list
const ProjectListSkeleton: React.FC = () => {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <Card key={item} className="mb-4 border-l-4 border-l-gray-200">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="w-full">
                <Skeleton className="h-6 w-1/3 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />

                <div className="flex gap-2 mb-4">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-32" />
                </div>
              </div>
              <Skeleton className="h-6 w-6 rounded-full" />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="w-full">
                  <Skeleton className="h-3 w-16 mb-1" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="w-full">
                  <Skeleton className="h-3 w-16 mb-1" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="w-full">
                  <Skeleton className="h-3 w-16 mb-1" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// Main Projects Page Component
const ProjectsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  const navigate = useNavigate();
  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    populateTenants();
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [populateTenants]);

  const selectedTenant =
    currentTenantIndex !== null ? tenants[currentTenantIndex] : null;

  // Count of projects by status for the status badges
  const statusCounts = useMemo(() => {
    const counts = {
      all: mockProjects.length,
      active: mockProjects.filter((p) => p.primaryStatus === "Active").length,
      recent: mockProjects.filter((p) => {
        const updatedDate = new Date(p.updatedAt);
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        return updatedDate > oneWeekAgo;
      }).length,
      favorites: mockProjects.filter((p) => p.isFavorite).length,
    };
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600">
              {selectedTenant
                ? `Manage projects for ${selectedTenant.name}`
                : "Manage all projects across tenants"}
            </p>
          </div>
        </div>

        <Card className="mb-6">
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

              <div className="flex gap-2">
                <div className="w-48">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Statuses</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="On Hold">On Hold</SelectItem>
                      <SelectItem value="Milestone">Milestone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" className="flex items-center gap-2">
                  <Filter size={16} />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="all" className="relative">
              All Projects
              <Badge className="ml-2 bg-gray-200 text-gray-700">
                {statusCounts.all}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="active" className="relative">
              Active
              <Badge className="ml-2 bg-blue-100 text-blue-700">
                {statusCounts.active}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="recent" className="relative">
              Recent
              <Badge className="ml-2 bg-green-100 text-green-700">
                {statusCounts.recent}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="favorites" className="relative">
              Favorites
              <Badge className="ml-2 bg-amber-100 text-amber-700">
                {statusCounts.favorites}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {isLoading ? (
              <ProjectListSkeleton />
            ) : (
              <ProjectList
                searchQuery={debouncedSearch}
                statusFilter={statusFilter}
              />
            )}
          </TabsContent>

          <TabsContent value="active">
            {isLoading ? (
              <ProjectListSkeleton />
            ) : (
              <ProjectList
                searchQuery={debouncedSearch}
                statusFilter="Active"
              />
            )}
          </TabsContent>

          <TabsContent value="recent">
            {isLoading ? (
              <ProjectListSkeleton />
            ) : (
              <ProjectList
                searchQuery={debouncedSearch}
                statusFilter={statusFilter}
              />
            )}
          </TabsContent>

          <TabsContent value="favorites">
            {isLoading ? (
              <ProjectListSkeleton />
            ) : (
              <ProjectList
                searchQuery={debouncedSearch}
                statusFilter={statusFilter}
                onlyFavorites={true}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectsPage;
