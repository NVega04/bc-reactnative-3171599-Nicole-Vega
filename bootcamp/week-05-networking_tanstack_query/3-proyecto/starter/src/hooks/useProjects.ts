// src/hooks/useProjects.ts
// Hooks personalizados para el dominio de construcción.
// Encapsulan fetching, creación y eliminación de proyectos de obra.
// Los componentes consumen estos hooks, no llaman a apiClient directamente.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateProjectPayload, Project, ProjectStatus } from '../types';

// ============================================================
// QUERY KEY
// ============================================================
// Centralizar la queryKey evita errores de typo al invalidar.
export const PROJECTS_QUERY_KEY = ['projects'] as const;

// ============================================================
// DATOS DE PRUEBA — enriquecimiento con dominio de construcción
// ============================================================
// JSONPlaceholder devuelve posts genéricos. Para que la app tenga
// coherencia con el dominio de construcción, enriquecemos cada post
// con campos simulados de obra: ubicación, cliente, presupuesto, etc.

const MOCK_LOCATIONS = [
  'Bogotá, Cra 7 #72-41',
  'Medellín, Av. El Poblado #15-22',
  'Cali, Av. 6N #23-10',
  'Barranquilla, Cra 53 #79-20',
  'Cartagena, Bocagrande Av. 4',
  'Bucaramanga, Cra 27 #56-03',
  'Pereira, Av. Circunvalar #12-47',
  'Santa Marta, El Rodadero #8-15',
];

const MOCK_CLIENTS = [
  'Viviendas del Norte S.A.',
  'Constructora Central Ltda.',
  'Condominio Sur E.U.',
  'Torre Empresarial S.A.S.',
  'Parque Industrial del Valle',
  'Urbanización Los Pinos',
  'Edificio Corporativo Andino',
  'Centro Comercial Plaza Mayor',
];

const MOCK_STATUSES: ProjectStatus[] = [
  'planning',
  'in_progress',
  'completed',
  'on_hold',
];

function mapPostToProject(post: any, index: number): Project {
  return {
    id: post.id,
    name: post.title,
    description: post.body,
    location: MOCK_LOCATIONS[index % MOCK_LOCATIONS.length],
    clientName: MOCK_CLIENTS[index % MOCK_CLIENTS.length],
    budget: 50_000_000 + index * 8_500_000,
    status: MOCK_STATUSES[index % MOCK_STATUSES.length],
    startDate: new Date(2025, index % 12, (index % 28) + 1).toISOString().split('T')[0],
  };
}

// ============================================================
// useProjects — obtener lista de proyectos de construcción
// ============================================================
// Consume /posts de JSONPlaceholder como proxy y enriquece
// los datos con campos simulados del dominio de obra.

export function useProjects() {
  return useQuery<Project[]>({
    queryKey: PROJECTS_QUERY_KEY,
    queryFn: async () => {
      // /posts actúa como proxy del endpoint real /projects
      const { data } = await apiClient.get<any[]>('/posts?_limit=15');
      // Enriquecemos los datos genéricos con campos de construcción
      return data.map((post, i) => mapPostToProject(post, i));
    },
  });
}

// ============================================================
// useProjectById — obtener un proyecto individual por ID
// ============================================================
// Usado en DetailScreen para obtener los detalles completos
// de un proyecto de obra.

export function useProjectById(id: string | number) {
  return useQuery<Project>({
    queryKey: [...PROJECTS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<any>(`/posts/${id}`);
      return mapPostToProject(data, Number(id) - 1);
    },
    // La query solo corre si hay un id válido
    enabled: !!id,
  });
}

// ============================================================
// useCreateProject — crear un nuevo proyecto de construcción
// ============================================================
// Envía un POST con los datos del formulario.
// JSONPlaceholder devuelve el mismo objeto con id asignado (201).

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation<Project, Error, CreateProjectPayload>({
    mutationFn: async (payload) => {
      // POST a /posts — JSONPlaceholder acepta cualquier JSON y lo devuelve
      const { data } = await apiClient.post<Project>('/posts', payload);
      return data;
    },
    onSuccess: () => {
      // Invalida el caché → TanStack Query refetch la lista automáticamente
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Error al crear el proyecto:', error.message);
    },
  });
}

// ============================================================
// useDeleteProject — eliminar un proyecto por ID
// ============================================================

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
  });
}
