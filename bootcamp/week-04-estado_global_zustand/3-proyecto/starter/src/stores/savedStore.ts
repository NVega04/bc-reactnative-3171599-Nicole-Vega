// src/stores/savedStore.ts
// Store Zustand para gestionar el pedido de materiales de construcción.
// Construimos SAS — permite agregar, eliminar y limpiar materiales del pedido.

import { create } from 'zustand';
import type { Material } from '../types';

// ============================================================
// INTERFACE DEL STORE DE PEDIDO
// ============================================================
// Define el estado y las acciones del pedido de materiales.
// Los materiales agregados representan una orden de compra
// que el cliente está preparando para la obra.

interface OrderStore {
  // Lista de materiales en el pedido
  materials: Material[];

  // Agrega un material al pedido si no está duplicado
  addToOrder: (material: Material) => void;

  // Elimina un material del pedido por su id
  removeFromOrder: (id: string) => void;

  // Vacía el pedido completamente (cancelar orden)
  clearOrder: () => void;

  // Verifica si un material ya está en el pedido
  isMaterialInOrder: (id: string) => boolean;
}

// ============================================================
// CREAR EL STORE DE PEDIDO DE MATERIALES
// ============================================================
export const useOrderStore = create<OrderStore>((set, get) => ({
  materials: [],

  addToOrder: (material) => {
    const alreadyInOrder = get().materials.some((m) => m.id === material.id);
    if (alreadyInOrder) return;
    set((state) => ({ materials: [...state.materials, material] }));
  },

  removeFromOrder: (id) => {
    set((state) => ({
      materials: state.materials.filter((m) => m.id !== id),
    }));
  },

  clearOrder: () => {
    set({ materials: [] });
  },

  isMaterialInOrder: (id) => {
    return get().materials.some((m) => m.id === id);
  },
}));
