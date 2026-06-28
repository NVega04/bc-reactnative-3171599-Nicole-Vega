// src/hooks/useItems.ts
// TanStack Query hooks con caché AsyncStorage para soporte offline.
// Dominio: Construimos SAS — proyectos de construcción.
// TODO: implementar el fallback de AsyncStorage en useProjects().

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createProject,
  fetchProjectById,
  fetchProjects,
  updateProject,
} from '../services/api';
import type { Project, ProjectsWithSource } from '../types';

// ─── Query keys ───────────────────────────────────────────────────────────────
const PROJECTS_QUERY_KEY = ['projects'] as const;

// ─── AsyncStorage key para caché offline ─────────────────────────────────────
const CACHE_KEY = '@projects_cache';

// ─── useProjects — lista de proyectos con caché offline ──────────────────────
export function useProjects() {
  return useQuery<ProjectsWithSource>({
    queryKey: PROJECTS_QUERY_KEY,
    queryFn: async (): Promise<ProjectsWithSource> => {
      // TODO: implementar caché AsyncStorage
      // ─────────────────────────────────────
      // try {
      //   const data = await fetchProjects();
      //   // Guardar en caché cuando hay red exitosa
      //   await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
      //   return { projects: data, source: 'network' };
      // } catch {
      //   // Sin red: intentar recuperar de caché
      //   const cached = await AsyncStorage.getItem(CACHE_KEY);
      //   if (cached) {
      //     return { projects: JSON.parse(cached) as Project[], source: 'cache' };
      //   }
      //   throw new Error('Sin red y sin caché disponible');
      // }

      // Placeholder hasta implementar el TODO:
      const data = await fetchProjects();
      return { projects: data, source: 'network' };
    },
    staleTime: 1000 * 60 * 5,
  });
}

// ─── useProjectById ───────────────────────────────────────────────────────────
export function useProjectById(id: number | string | undefined) {
  return useQuery({
    queryKey: [...PROJECTS_QUERY_KEY, id],
    queryFn: () => fetchProjectById(id!),
    enabled: id !== undefined,
  });
}

// ─── useCreateProject ─────────────────────────────────────────────────────────
export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<Project, 'id'>) => createProject(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
  });
}

// ─── useUpdateProject ─────────────────────────────────────────────────────────
export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...payload
    }: { id: number | string } & Partial<Omit<Project, 'id'>>) =>
      updateProject(id, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: [...PROJECTS_QUERY_KEY, variables.id],
      });
    },
  });
}
