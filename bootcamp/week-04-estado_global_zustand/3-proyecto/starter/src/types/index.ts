// src/types/index.ts
// Interface principal del dominio de construcción — Construimos SAS.
// Representa un material de construcción disponible en el catálogo.

export interface Material {
  id: string;
  name: string;
  description: string;
  // Campos específicos del dominio de construcción
  price: number;        // Precio en pesos colombianos (COP)
  category: string;     // Categoría del material (Aglomerantes, Aceros, etc.)
  unit: string;         // Unidad de medida (kg, m³, unidad, litro, etc.)
  stock: number;        // Cantidad disponible en inventario
}
