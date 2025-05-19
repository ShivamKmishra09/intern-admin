import { ReactNode } from "react";

export type SandboxFeatureStatus =
  | "concept"
  | "in-progress"
  | "experimental"
  | "demo";

export interface Feature {
  id: string;
  title: string;
  description: string;
  status: SandboxFeatureStatus;
  component: React.ComponentType;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  status: SandboxFeatureStatus;
  onClick: () => void;
}

export interface FeatureListProps {
  features: Array<{
    id: string;
    title: string;
    description: string;
    status: SandboxFeatureStatus;
  }>;
  filter?: string;
  onFeatureClick: (id: string) => void;
}

export interface FeatureTabsProps {
  features: Array<{
    id: string;
    title: string;
    description: string;
    status: SandboxFeatureStatus;
  }>;
  onFeatureClick: (id: string) => void;
}

export interface FeatureDetailProps {
  feature:
    | {
        id: string;
        title: string;
        description: string;
        component: React.ComponentType;
      }
    | undefined;
  onBack: () => void;
}

export type InteractionMode = "initial" | "query" | "generate" | "chat";

export interface ActionOption {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  mode: InteractionMode;
  features?: string[];
}
