// src/types/index.ts
// Tipos globales del proyecto — dominio: Construimos SAS (construcción).

export interface Project {
  id: number;
  name: string;                    // Nombre del proyecto de obra
  description: string;             // Descripción del proyecto
  budget: number;                  // Presupuesto en COP
  location: string;                // Ubicación de la obra
  status: 'planning' | 'in_progress' | 'completed'; // Estado del proyecto
  managerId: number;              // ID del encargado / maestro de obra
}

// Tipo para el estado offline de la lista de proyectos
export interface ProjectsWithSource {
  projects: Project[];
  source: 'network' | 'cache';
}
