export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ForecastParams {
  sizeSqft: number;
  bedrooms: number;
  location: "Metro Core" | "Suburban Growth" | "High-Tech Corridor" | "Coastal Premium";
  yearBuilt: number;
  luxuryLevel: "standard" | "premium" | "ultra-luxury";
}

export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  timeline: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  summary: string;
  challenges: string[];
  achievements: string[];
}
