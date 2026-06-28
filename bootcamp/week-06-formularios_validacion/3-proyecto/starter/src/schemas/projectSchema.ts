// src/schemas/projectSchema.ts
// Schema Zod para el formulario de proyecto de construcción.
// Dominio: Construimos SAS — gestión de obras civiles.

import { z } from 'zod';

export const projectSchema = z.object({
  // Nombre del proyecto — identifica la obra
  name: z
    .string()
    .min(1, 'El nombre del proyecto es requerido')
    .max(80, 'Máx. 80 caracteres'),

  // Ubicación de la obra — dirección o zona de ejecución
  location: z
    .string()
    .min(1, 'La ubicación es requerida')
    .max(150, 'Máx. 150 caracteres'),

  // Presupuesto de la obra en pesos — debe ser un número positivo
  budget: z.coerce
    .number()
    .positive('El presupuesto debe ser mayor que 0'),
});

// El tipo TypeScript se infiere automáticamente — sin interfaz duplicada
export type ProjectFormData = z.infer<typeof projectSchema>;
