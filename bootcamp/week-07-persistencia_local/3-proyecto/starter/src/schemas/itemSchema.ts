// src/schemas/itemSchema.ts
// Schema Zod para validar el formulario de creación/edición de proyectos.
// Dominio: Construimos SAS (construcción).

import { z } from 'zod';

export const projectSchema = z.object({
  name: z
    .string({ required_error: 'El nombre del proyecto es requerido' })
    .min(1, 'El nombre no puede estar vacío')
    .max(80, 'Máximo 80 caracteres'),
  description: z
    .string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
    .or(z.literal('')),
  budget: z.coerce
    .number({ required_error: 'El presupuesto es requerido' })
    .positive('El presupuesto debe ser mayor a 0')
    .max(9_999_999_999, 'Presupuesto demasiado alto'),
  location: z
    .string({ required_error: 'La ubicación es requerida' })
    .min(1, 'La ubicación no puede estar vacía')
    .max(120, 'Máximo 120 caracteres'),
  status: z.enum(['planning', 'in_progress', 'completed'], {
    required_error: 'El estado es requerido',
    invalid_type_error: 'Estado inválido',
  }),
});

// El tipo se infiere del schema — no duplicar con interface manual
export type ProjectFormData = z.infer<typeof projectSchema>;
