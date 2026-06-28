// ============================================
// TYPES — Semana 02
// Define aquí la interfaz de tu dominio
// ============================================

export type ProjectStatus = 'en_progreso' | 'completado' | 'pendiente' | 'cancelado';

export interface Project {
  id: string;
  /** Nombre del proyecto de construcción */
  name: string;
  /** Ubicación / ciudad donde se ejecuta la obra */
  location: string;
  /** Estado actual del proyecto */
  status: ProjectStatus;
  /** Presupuesto en millones de pesos colombianos */
  budget: number;
  /** Porcentaje de avance de la obra (0-100) */
  progress: number;
  /** Ingeniero o responsable a cargo */
  responsible: string;
}

// TODO: Si necesitas tipos auxiliares (enums, categorías, etc.), defínelos aquí
// Ejemplo:
// export type ConstructionType = 'edificacion' | 'obra_civil' | 'industrial' | 'remodelacion';
