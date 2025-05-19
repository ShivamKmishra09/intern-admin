import { ReactNode } from "react";

export type ProjectStatus = "pending" | "approved" | "rejected";
export type ProjectComplexity = "low" | "medium" | "high";
export type MessageType = "user" | "bot" | "project";

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  timestamp: Date;
  skills: string[];
  teamSize: number;
  duration: string;
  complexity: ProjectComplexity;
  estimatedHours: number;
  suggestedTeam: string[];
}

export interface Message {
  id: string;
  type: MessageType;
  content: string;
  timestamp: Date;
  project?: Project;
  showSuggestions?: boolean;
}

export interface SuggestedPrompt {
  text: string;
  icon: ReactNode;
}

export interface MessageBubbleProps {
  message: Message;
  onPromptClick: (text: string) => void;
  onProjectAction: (project: Project, action: "approve" | "reject") => void;
  suggestedPrompts: SuggestedPrompt[];
}

export interface ProjectCardProps {
  project: Project;
  onProjectAction: (project: Project, action: "approve" | "reject") => void;
}

export interface TypingIndicatorProps {
  isGenerating?: boolean;
}
