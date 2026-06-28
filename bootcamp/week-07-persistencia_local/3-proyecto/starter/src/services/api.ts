// src/services/api.ts
// Capa de acceso a datos para proyectos de construcción.
// Consume JSONPlaceholder como backend de práctica y enriquece
// la respuesta con datos simulados propios del dominio.
import axios from 'axios';
import type { Project } from '../types';

// ─── Tipos de la respuesta cruda de JSONPlaceholder ─────────────────────────
interface PostResponse {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// ─── Datos simulados del dominio Construimos SAS ────────────────────────────
const MOCK_LOCATIONS = [
  'Cra 45 #12-34, Medellín',
  'Calle 80 #15-22, Bogotá',
  'Av. Regional #56-10, Barranquilla',
  'Km 5 Vía Las Palmas, Envigado',
  'Diagonal 32 #8-45, Bucaramanga',
];

const STATUSES: Project['status'][] = ['planning', 'in_progress', 'completed'];

function mockDomainFields(post: PostResponse): Project {
  return {
    id: post.id,
    name: post.title,
    description: post.body,
    budget: 50_000_000 + Math.floor(Math.random() * 950_000_000), // Entre 50M y 1.000M COP
    location: MOCK_LOCATIONS[post.id % MOCK_LOCATIONS.length],
    status: STATUSES[post.id % STATUSES.length],
    managerId: post.userId,
  };
}

// ─── Cliente Axios ──────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Obtener lista de proyectos ─────────────────────────────────────────────
export async function fetchProjects(): Promise<Project[]> {
  const { data } = await api.get<PostResponse[]>('/posts', {
    params: { _limit: 15 },
  });
  return data.map(mockDomainFields);
}

// ─── Obtener un proyecto por ID ─────────────────────────────────────────────
export async function fetchProjectById(id: number | string): Promise<Project> {
  const { data } = await api.get<PostResponse>(`/posts/${id}`);
  return mockDomainFields(data);
}

// ─── Crear proyecto ─────────────────────────────────────────────────────────
export async function createProject(
  payload: Omit<Project, 'id'>,
): Promise<Project> {
  // Mapear al formato que espera JSONPlaceholder
  const postPayload = {
    title: payload.name,
    body: payload.description,
    userId: payload.managerId,
  };
  const { data } = await api.post<PostResponse>('/posts', postPayload);
  // Retornar con los campos de dominio (el backend simulado no los guarda)
  return { ...payload, id: data.id };
}

// ─── Actualizar proyecto ────────────────────────────────────────────────────
export async function updateProject(
  id: number | string,
  payload: Partial<Omit<Project, 'id'>>,
): Promise<Project> {
  const postPayload: Record<string, unknown> = {};
  if (payload.name) postPayload.title = payload.name;
  if (payload.description) postPayload.body = payload.description;
  if (payload.managerId !== undefined) postPayload.userId = payload.managerId;

  const { data } = await api.put<PostResponse>(`/posts/${id}`, postPayload);
  return { ...payload, ...mockDomainFields(data), id: Number(id) } as Project;
}
