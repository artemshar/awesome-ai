// Imported both by the site and by Node scripts in /scripts (native TS type
// stripping), so it must stay free of runtime imports and non-erasable syntax.
import type {Category, CategoryType, Tag, TagType} from "./types";

export const Categories: Record<CategoryType, Category> = {
  foundationModels: {
    label: "Foundation Models",
    description: "Core AI models and APIs that power modern AI applications",
    color: "#4A90E2",
  },
  developmentEnvironment: {
    label: "Development Environment",
    description: "Integrated Development Environments, code assistants, testing, and documentation tools",
    color: "#7ED321",
  },
  appDevelopment: {
    label: "Application Development",
    description: "Full-stack generators, UI/UX tools, and backend development platforms",
    color: "#F5A623",
  },
  mediaGeneration: {
    label: "Media Generation",
    description: "AI-powered image, video, and audio generation and editing tools",
    color: "#BD10E0",
  },
  businessProductivity: {
    label: "Business & Productivity",
    description: "Content generation, project management, and workflow automation tools",
    color: "#50E3C2",
  },
  infrastructureOperations: {
    label: "Infrastructure & Operations",
    description: "Model serving, deployment, security, and compliance solutions",
    color: "#D0021B",
  },
  researchEducation: {
    label: "Research & Education",
    description: "Research tools, experimentation platforms, and educational resources",
    color: "#9013FE",
  },
  versionControl: {
    label: "Version Control",
    description: "Git clients, PR tools, and code review automation platforms",
    color: "#FF6B35",
  },
  codeGeneration: {
    label: "Code Generation",
    description: "Code generators, shell tools, and snippet creation utilities",
    color: "#1976D2",
  },
  pluginsIntegrations: {
    label: "Plugins & Integrations",
    description: "Development agents, plugins, and third-party integrations",
    color: "#388E3C",
  },
  contentGeneration: {
    label: "Content Generation",
    description: "Tools for generating text, images, and other content using AI",
    color: "#6C757D",
  },
  projectManagement: {
    label: "Project Management",
    description: "Tools for managing projects, tasks, and workflows using AI",
    color: "#00897B",
  },
  aiAgentsWorkflows: {
    label: "AI Agents & Workflows",
    description: "Tools for building AI agents and workflows",
    color: "#F06292",
  },
};

export const CategoryList = Object.keys(Categories) as CategoryType[];

export const Tags: Record<TagType, Tag> = {
  favorite: {
    label: "Our Favorite",
    description: "Our favorite AI tools that you must absolutely check out! (maintainers only)",
    color: "#e9669e",
  },
  opensource: {
    label: "Open Source",
    description: "Source code is publicly available (partially or completely)",
    color: "#2EA44F",
  },
  proprietary: {
    label: "Proprietary",
    description: "Owned by a specific entity, source code is not publicly available",
    color: "#6E7781",
  },
  mcp: {
    label: "MCP",
    description: "Ships a Model Context Protocol (MCP) server, so AI agents can use it directly",
    color: "#0EA5E9",
  },
};

export const TagList = Object.keys(Tags) as TagType[];
