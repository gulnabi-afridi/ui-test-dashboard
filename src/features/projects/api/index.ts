import axios from "axios";
import { type Project, type MetricsResponse, type TrafficHistory } from "../types";

const api = axios.create({
  baseURL: "/api/proxy",
});

// GET ALL PROJECTS

export const fetchProjects = async (): Promise<Project[]> => {
  const { data } = await api.get<{ data: Project[] }>("/get-dashboard-projects");
  return data.data;
};

// GET PROJECT METRICS

export const fetchProjectMetrics = async (project: string): Promise<MetricsResponse> => {
  const { data } = await api.get<MetricsResponse>("/get-dashboard-project-metrics", {
    params: { project },
  });
  return data;
};

// GET TRAFFIC HISTORY

export const fetchTrafficHistory = async (project: string): Promise<TrafficHistory[]> => {
  const { data } = await api.get<TrafficHistory[]>(
    "/get-dashboard-project-traffic-history",
    { params: { project } }
  );
  return data;
};

// CREATE PROJECT

export const createProject = async (project: string): Promise<{ success: boolean }> => {
  const { data } = await api.post<{ success: boolean }>("/create-dashboard-project", {
    project,
  });
  return data;
};
