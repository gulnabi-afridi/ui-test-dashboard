export interface Project {
  PROJECT: string;
  THUMBNAIL: string | null;
}

export interface ProjectMetrics {
  DR: number;
  TRAFFIC: number;
  RD: number;
  KEYWORDS: number;
}

export interface MetricsResponse {
  metrics: ProjectMetrics;
  oldMetrics: ProjectMetrics | null;
}

export interface TrafficHistory {
  TRAFFIC: number;
  DATE: string;
}
