// src/types/index.ts
// Define los tipos de datos del dominio de construcción.
// La interfaz Project representa un proyecto de obra civil.

// ============================================
// INTERFAZ PRINCIPAL DEL DOMINIO — Proyecto
// ============================================

export interface Project {
  // Identificador único del proyecto
  id: string;
  // Nombre comercial del proyecto de construcción
  name: string;
  // Descripción general de la obra
  description: string;

  // Ubicación geográfica del proyecto
  location: string;
  // Presupuesto estimado en pesos colombianos (COP)
  budget: number;
  // Estado actual del proyecto
  status: ProjectStatus;
  // Fecha estimada de inicio de obra
  startDate: string;
  // Fecha estimada de entrega
  endDate: string;
  // Cliente o entidad contratante
  client: string;
  // Categoría del proyecto (vivienda, comercial, infraestructura, etc.)
  category: string;
}

// ============================================
// TIPOS AUXILIARES
// ============================================

// Estados posibles de un proyecto de construcción
export type ProjectStatus =
  | 'planning'     // En planeación
  | 'in_progress'  // En ejecución
  | 'completed'    // Finalizado
  | 'on_hold';     // Suspendido
