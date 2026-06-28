// src/hooks/useProjects.ts
// Custom hooks para CRUD de proyectos de construcción usando TanStack Query + Axios
// Dominio: Construimos SAS

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient } from '../services/api';
import type { CreateProjectPayload, Project, UpdateProjectPayload } from '../types';

export const PROJECTS_QUERY_KEY = ['projects'] as const;

// ─────────────────────────────────────────
// READ — lista de proyectos
// ─────────────────────────────────────────

export function useProjects() {
  return useQuery<Project[]>({
    queryKey: PROJECTS_QUERY_KEY,
    queryFn: () => apiClient.get<Project[]>('/posts?_limit=15').then(r => r.data),
  });
}

// ─────────────────────────────────────────
// READ — proyecto individual (para formulario Edit)
// ─────────────────────────────────────────

export function useProjectById(id: number | string) {
  return useQuery<Project>({
    queryKey: [...PROJECTS_QUERY_KEY, id],
    queryFn: () => apiClient.get<Project>(`/posts/${id}`).then(r => r.data),
    enabled: !!id,
  });
}

// ─────────────────────────────────────────
// CREATE — registrar un nuevo proyecto de obra
// ─────────────────────────────────────────

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation<Project, Error, CreateProjectPayload>({
    mutationFn: (payload) =>
      apiClient.post<Project>('/posts', payload).then(r => r.data),
    onSuccess: () => {
      // Invalidar la lista para que se refresque automáticamente
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
  });
}

// ─────────────────────────────────────────
// UPDATE — actualizar datos de un proyecto existente
// ─────────────────────────────────────────

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation<Project, Error, UpdateProjectPayload>({
    mutationFn: (payload) =>
      apiClient.put<Project>(`/posts/${payload.id}`, payload).then(r => r.data),
    onSuccess: (_, variables) => {
      // Invalidar lista y proyecto individual
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...PROJECTS_QUERY_KEY, variables.id] });
    },
  });
}
