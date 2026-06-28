// src/services/api.ts
// Instancia Axios centralizada para Construimos SAS.
// Consume JSONPlaceholder como API de práctica (proxy).

import axios from 'axios';

// ============================================================
// BASE URL
// ============================================================
// JSONPlaceholder se usa como API de práctica.
// El endpoint /posts sirve como proxy del recurso /projects
// de nuestro dominio de construcción.
//
// Para producción, reemplazar por la URL real de la API:
//   https://api.construimossas.com/v1

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://jsonplaceholder.typicode.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ============================================================
// INTERCEPTOR DE RESPUESTA — manejo global de errores
// ============================================================
// Registra errores de red en desarrollo para facilitar
// la depuración de las llamadas a la API.

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log de red para debugging en desarrollo
    if (__DEV__) {
      console.error('[API Error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  }
);
