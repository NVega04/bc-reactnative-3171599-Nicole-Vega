// src/screens/DetailScreen.tsx
// Pantalla de detalle de un proyecto de Construimos SAS.
// Recibe los datos del proyecto seleccionado via params del Stack Navigator.
// Muestra toda la información relevante: ubicación, presupuesto, estado,
// fechas, cliente y categoría.

import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import type { ProjectStatus } from '../types';

// Tipo del route hook para leer los params tipados de esta pantalla
type DetailScreenRouteProp = RouteProp<HomeStackParamList, 'HomeDetail'>;

/**
 * Mapea el estado del proyecto a su etiqueta en español y color asociado.
 */
const STATUS_MAP: Record<ProjectStatus, { label: string; color: string }> = {
  planning: { label: 'En planeación', color: COLORS.info },
  in_progress: { label: 'En ejecución', color: COLORS.warning },
  completed: { label: 'Finalizado', color: COLORS.success },
  on_hold: { label: 'Suspendido', color: COLORS.error },
};

/**
 * Formatea un valor en pesos colombianos a una representación legible.
 * Ejemplo: 18_500_000_000 → "$18.500 millones"
 */
function formatBudget(amount: number): string {
  const billions = amount / 1_000_000_000;
  return `$${billions.toFixed(billions % 1 === 0 ? 0 : 1)} mil millones`;
}

export function DetailScreen(): React.JSX.Element {
  // Extrae todos los parámetros enviados desde HomeScreen al navegar
  const route = useRoute<DetailScreenRouteProp>();
  const {
    id,
    name,
    description,
    location,
    budget,
    status,
    startDate,
    endDate,
    client,
    category,
  } = route.params;

  const statusConfig = STATUS_MAP[status];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Nombre del proyecto — título principal */}
      <Text style={styles.name}>{name}</Text>

      {/* Badge de estado con color semántico */}
      <View style={[styles.statusBadge, { backgroundColor: statusConfig.color + '22' }]}>
        <Text style={[styles.statusText, { color: statusConfig.color }]}>
          {statusConfig.label}
        </Text>
      </View>

      {/* Descripción general del proyecto */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Descripción</Text>
        <Text style={styles.fieldValue}>{description}</Text>
      </View>

      {/* Sección de detalles — información estructurada del proyecto */}
      <Text style={styles.sectionTitle}>Detalles del Proyecto</Text>

      {/* Ubicación geográfica de la obra */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Ubicación</Text>
        <Text style={styles.fieldValue}>{location}</Text>
      </View>

      {/* Presupuesto estimado */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Presupuesto</Text>
        <Text style={styles.fieldValue}>{formatBudget(budget)}</Text>
      </View>

      {/* Cliente contratante */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Cliente</Text>
        <Text style={styles.fieldValue}>{client}</Text>
      </View>

      {/* Categoría del proyecto */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Categoría</Text>
        <Text style={styles.fieldValue}>{category}</Text>
      </View>

      {/* Fechas de inicio y entrega */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Fecha de Inicio</Text>
        <Text style={styles.fieldValue}>
          {new Date(startDate + 'T00:00:00').toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Fecha de Entrega</Text>
        <Text style={styles.fieldValue}>
          {new Date(endDate + 'T00:00:00').toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      {/* Identificador interno del proyecto */}
      <View style={styles.referenceTag}>
        <Text style={styles.referenceText}>Referencia interna: #{id}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.base,
    gap: SPACING.md,
  },
  // Nombre del proyecto
  name: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  // Badge de estado
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.md,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
  // Título de sección
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  // Campo de detalle (etiqueta + valor)
  field: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  // Referencia interna
  referenceTag: {
    alignItems: 'center',
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  referenceText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
  },
});
