import { useQuery } from "@tanstack/react-query";
import { api, type Phase, type Stage, type Role } from "@shared/routes";

// ============================================
// DATA HOOKS
// ============================================

export function usePhases() {
  return useQuery({
    queryKey: [api.phases.list.path],
    queryFn: async () => {
      // In a real app, fetch from API. 
      // For this demo, if API fails or returns empty, we might want fallback data,
      // but let's try to stick to the pattern.
      // Ideally the backend is seeded.
      const res = await fetch(api.phases.list.path);
      if (!res.ok) throw new Error("Failed to fetch phases");
      return api.phases.list.responses[200].parse(await res.json());
    },
  });
}

export function useStages() {
  return useQuery({
    queryKey: [api.stages.list.path],
    queryFn: async () => {
      const res = await fetch(api.stages.list.path);
      if (!res.ok) throw new Error("Failed to fetch stages");
      return api.stages.list.responses[200].parse(await res.json());
    },
  });
}

export function useRoles() {
  return useQuery({
    queryKey: [api.roles.list.path],
    queryFn: async () => {
      const res = await fetch(api.roles.list.path);
      if (!res.ok) throw new Error("Failed to fetch roles");
      return api.roles.list.responses[200].parse(await res.json());
    },
  });
}

// Helper to filter stages by phase
export function useStagesByPhase(phaseId: number) {
  const { data: stages, ...rest } = useStages();
  const filtered = stages?.filter(s => s.phaseId === phaseId) ?? [];
  return { data: filtered, ...rest };
}
