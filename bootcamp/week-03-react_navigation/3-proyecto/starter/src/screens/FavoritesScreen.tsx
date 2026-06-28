// src/screens/FavoritesScreen.tsx
// Segunda pestaña del Tab Navigator — Proyectos Destacados.
// Muestra los proyectos emblemáticos del portafolio de Construimos SAS.
// Cada tarjeta muestra nombre, presupuesto, ubicación y estado.

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { FAVORITES } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Project, ProjectStatus } from '../types';

/**
 * Mapea el estado del proyecto a etiqueta en español y color asociado.
 */
const STATUS_MAP: Record<ProjectStatus, { label: string; color: string }> = {
  planning: { label: 'Planeación', color: COLORS.info },
  in_progress: { label: 'En ejecución', color: COLORS.warning },
  completed: { label: 'Finalizado', color: COLORS.success },
  on_hold: { label: 'Suspendido', color: COLORS.error },
};

/**
 * Formatea un valor numérico a pesos colombianos legibles.
 */
function formatBudget(amount: number): string {
  const billions = amount / 1_000_000_000;
  return `$${billions.toFixed(billions % 1 === 0 ? 0 : 1)} mil millones`;
}

export function FavoritesScreen(): React.JSX.Element {
  /**
   * Renderiza cada proyecto destacado.
   * Muestra el nombre, una estrella, presupuesto, ubicación y el estado actual.
   */
  function renderFeaturedProject({ item }: { item: Project }): React.JSX.Element {
    const statusConfig = STATUS_MAP[item.status];

    return (
      <View style={styles.card}>
        {/* Ícono de proyecto destacado */}
        <Text style={styles.starIcon}>★</Text>

        <View style={styles.cardContent}>
          {/* Nombre del proyecto */}
          <Text style={styles.projectName}>{item.name}</Text>

          {/* Información resumida */}
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>{formatBudget(item.budget)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoText} numberOfLines={1}>
              {item.location}
            </Text>
          </View>

          {/* Estado del proyecto */}
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusConfig.color + '22' },
            ]}
          >
            <Text style={[styles.statusLabel, { color: statusConfig.color }]}>
              {statusConfig.label}
            </Text>
          </View>

          {/* Categoría */}
          <Text style={styles.category}>{item.category}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Título de la sección de proyectos destacados */}
      <Text style={styles.title}>Proyectos Destacados</Text>

      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        renderItem={renderFeaturedProject}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // Mensaje cuando no hay proyectos destacados
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No hay proyectos destacados en este momento
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.sm,
  },
  list: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
  },
  // Tarjeta de proyecto destacado
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  starIcon: {
    fontSize: TYPOGRAPHY.size.lg,
    color: COLORS.accent,
    marginTop: 2,
  },
  cardContent: {
    flex: 1,
  },
  projectName: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  infoRow: {
    marginBottom: 2,
  },
  infoText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    marginTop: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  statusLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
  },
  category: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
  },
  // Separador y vacío
  separator: {
    height: SPACING.sm,
  },
  emptyContainer: {
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textMuted,
  },
});
