// src/navigation/types.ts
// Define los tipos de parámetros para cada navigator del dominio Construimos SAS.
// Esto habilita autocompletado y verificación en tiempo de compilación.

import type { ProjectStatus } from '../types';

// ============================================
// TAB NAVIGATOR — pantallas de nivel raíz
// ============================================

export type RootTabParamList = {
  // Pestaña principal con Stack interno (lista de proyectos → detalle)
  Home: undefined;
  // Pestaña secundaria de proyectos destacados
  Favorites: undefined;
};

// ============================================
// STACK NAVIGATOR — anidado dentro de la pestaña Home
// ============================================

export type HomeStackParamList = {
  // Pantalla de lista de proyectos (sin params)
  HomeList: undefined;
  // Pantalla de detalle — recibe los datos completos del proyecto
  HomeDetail: {
    id: string;
    name: string;
    description: string;
    location: string;
    budget: number;
    status: ProjectStatus;
    startDate: string;
    endDate: string;
    client: string;
    category: string;
  };
};
