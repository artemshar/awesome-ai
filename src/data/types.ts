export type CategoryType =
  | "foundationModels"
  | "developmentEnvironment"
  | "appDevelopment"
  | "mediaGeneration"
  | "businessProductivity"
  | "infrastructureOperations"
  | "researchEducation"
  | "versionControl"
  | "codeGeneration"
  | "pluginsIntegrations"
  | "contentGeneration"
  | "projectManagement"
  | "aiAgentsWorkflows";

export type TagType = "favorite" | "opensource" | "proprietary" | "mcp";

export type AwesomeAI = {
  slug: string;
  title: string;
  description: string;
  preview: string | null; // null = use our serverless screenshot service
  website: string;
  source: string | null;
  // The first category is the main one: it defines the README section.
  categories: CategoryType[];
  tags: TagType[];
  addedAt: string; // YYYY-MM-DD
};

export type Category = {
  label: string;
  description: string;
  color: string;
};

export type Tag = {
  label: string;
  description: string;
  color: string;
};
