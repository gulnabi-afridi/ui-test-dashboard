import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Project, MetricsResponse, TrafficHistory } from "../types";
import {
  fetchProjects,
  fetchProjectMetrics,
  fetchTrafficHistory,
  createProject,
} from "../api";

const localProjects: Project[] = [];

export const useProjects = () => {
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const serverProjects = await fetchProjects();
      const serverNames = new Set(serverProjects.map((p) => p.PROJECT.toLowerCase()));
      const missing = localProjects.filter((lp) => !serverNames.has(lp.PROJECT.toLowerCase()));
      const merged = [...serverProjects, ...missing];
      const seen = new Set<string>();
      return merged.filter((p) => {
        const key = p.PROJECT.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    },
    refetchOnWindowFocus: false,
  });
};

export const useProjectMetrics = (project: string) => {
  return useQuery<MetricsResponse>({
    queryKey: ["projectMetrics", project],
    queryFn: () => fetchProjectMetrics(project),
    enabled: !!project,
    refetchOnWindowFocus: false,
  });
};

export const useTrafficHistory = (project: string) => {
  return useQuery<TrafficHistory[]>({
    queryKey: ["trafficHistory", project],
    queryFn: () => fetchTrafficHistory(project),
    enabled: !!project,
    refetchOnWindowFocus: false,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation<{ success: boolean }, Error, string, { previousProjects?: Project[] }>({
    mutationFn: createProject,
    onMutate: async (newProjectUrl) => {
      await queryClient.cancelQueries({ queryKey: ["projects"] });
      const previousProjects = queryClient.getQueryData<Project[]>(["projects"]);
      queryClient.setQueryData<Project[]>(["projects"], (old) => [
        ...(old ?? []),
        { PROJECT: newProjectUrl, THUMBNAIL: null },
      ]);
      return { previousProjects };
    },
    onSuccess: (_data, newProjectUrl) => {
      localProjects.push({ PROJECT: newProjectUrl, THUMBNAIL: null });
    },
    onError: (_err, _newProjectUrl, context) => {
      if (context?.previousProjects) {
        queryClient.setQueryData(["projects"], context.previousProjects);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
