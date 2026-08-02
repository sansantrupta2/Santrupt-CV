export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  techStack: string[];
  architecturePatterns?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  company: string;
  type: "AI/RAG" | "Automation/MCP" | "Cloud Backend" | "Microservices" | "Enterprise Web";
  period: string;
  description: string;
  keyHighlights: string[];
  techStack: string[];
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: "AI & Innovation" | "Automation & Productivity" | "Engineering Impact";
  metric: string;
  description: string;
  details: string;
  tech: string[];
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 1-100
    isPrimary?: boolean;
    description?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}
