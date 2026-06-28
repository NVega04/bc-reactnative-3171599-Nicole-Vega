// src/types/index.ts
// Interfaces del dominio de construcción — Construimos SAS.
// Modelo de proyecto de obra.

// ============================================================
// MODELO PRINCIPAL — Project
// ============================================================
// Representa un proyecto de construcción en la empresa Construimos SAS.
// Cada obra tiene ubicación, cliente, presupuesto y estado.

export interface Project {
  id: string | number;
  // Nombre del proyecto (ej. "Torre Norte", "Edificio Central")
  name: string;
  // Ubicación física de la obra
  location: string;
  // Nombre del cliente que contrató la obra
  clientName: string;
  // Presupuesto asignado en pesos colombianos (COP)
  budget: number;
  // Estado actual del proyecto de construcción
  status: ProjectStatus;
  // Fecha de inicio de la obra (formato ISO 8601)
  startDate: string;
  // Descripción opcional con detalles de la obra
  description?: string;
}

// ============================================================
// ESTADOS DE UN PROYECTO DE CONSTRUCCIÓN
// ============================================================
export type ProjectStatus =
  | 'planning'      // En planeación — estudios y diseños
  | 'in_progress'   // En ejecución — obra en marcha
  | 'completed'     // Finalizado — obra entregada
  | 'on_hold';      // Suspendido — obra detenida temporalmente

// ============================================================
// PAYLOAD DE CREACIÓN
// ============================================================
// Datos que se envían al crear un nuevo proyecto.
// El servidor asigna el id automáticamente.

export type CreateProjectPayload = Omit<Project, 'id'>;
