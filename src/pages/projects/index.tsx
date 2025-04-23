import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
import { Filter, Plus, Search } from "lucide-react";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";
import ProjectCard from "./components/ProjectsCard";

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
    i % 3 === 0 ? "Sign NDA" : i % 3 === 1 ? "Milestone" : "Sign Requested",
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
      className="space-y-4 p-2"
    />
  );
};

// Search and Filter Component
const SearchAndFilterBar: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
}> = ({ searchQuery, setSearchQuery, statusFilter, setStatusFilter }) => {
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
  );
};

// Project Tabs Component
const ProjectTabs: React.FC<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
  statusCounts: {
    all: number;
    active: number;
    recent: number;
    favorites: number;
  };
  isLoading: boolean;
  debouncedSearch: string;
  statusFilter: string;
}> = ({
  activeTab,
  setActiveTab,
  statusCounts,
  isLoading,
  debouncedSearch,
  statusFilter,
}) => {
  return (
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
          <Badge className="ml-2 bg-primary-light text-primary-dark">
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
          <div className="flex justify-center py-12">
            <GenericSpinner size="lg" />
          </div>
        ) : (
          <ProjectList
            searchQuery={debouncedSearch}
            statusFilter={statusFilter}
          />
        )}
      </TabsContent>

      <TabsContent value="active">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <GenericSpinner size="lg" />
          </div>
        ) : (
          <ProjectList searchQuery={debouncedSearch} statusFilter="Active" />
        )}
      </TabsContent>

      <TabsContent value="recent">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <GenericSpinner size="lg" />
          </div>
        ) : (
          <ProjectList
            searchQuery={debouncedSearch}
            statusFilter={statusFilter}
          />
        )}
      </TabsContent>

      <TabsContent value="favorites">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <GenericSpinner size="lg" />
          </div>
        ) : (
          <ProjectList
            searchQuery={debouncedSearch}
            statusFilter={statusFilter}
            onlyFavorites={true}
          />
        )}
      </TabsContent>
    </Tabs>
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

  const handleCreateProject = () => {
    navigate("/projects/new");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600">
              {selectedTenant
                ? `Manage projects for ${selectedTenant.name}`
                : "Manage all projects across tenants"}
            </p>
          </div>
        </div>

        <SearchAndFilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <Card className="border-none shadow-none">
          <CardContent className="px-0 py-6">
            <ProjectTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              statusCounts={statusCounts}
              isLoading={isLoading}
              debouncedSearch={debouncedSearch}
              statusFilter={statusFilter}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProjectsPage;
