// src/types/index.ts
// Tipos de datos del dominio de construcción — Construimos SAS

export interface Project {
  id: number;
  userId: number;
  name: string;   // Nombre del proyecto de obra
  location: string; // Ubicación de la obra
  budget: number;   // Presupuesto en pesos
}

// Payload para crear un nuevo proyecto (sin id — lo asigna el servidor)
export interface CreateProjectPayload {
  name: string;
  location: string;
  budget: number;
  userId: number;
}

// Payload para actualizar un proyecto existente (id requerido + campos editables)
export interface UpdateProjectPayload {
  id: number;
  name: string;
  location: string;
  budget: number;
}
