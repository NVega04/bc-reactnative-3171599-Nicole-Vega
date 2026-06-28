import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Project, ProjectStatus } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface ItemCardProps {
  item: Project;
  onPress: (item: Project) => void;
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  en_progreso: 'En progreso',
  completado: 'Completado',
  pendiente: 'Pendiente',
  cancelado: 'Cancelado',
};

const STATUS_COLORS: Record<ProjectStatus, { bg: string; text: string }> = {
  en_progreso: { bg: COLORS.info + '33', text: COLORS.info },
  completado: { bg: COLORS.success + '33', text: COLORS.success },
  pendiente: { bg: COLORS.warning + '33', text: COLORS.warning },
  cancelado: { bg: COLORS.error + '33', text: COLORS.error },
};

/**
 * Tarjeta reutilizable para mostrar un elemento del dominio.
 * Personaliza el contenido según los campos de tu interfaz Project.
 */
export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  const statusStyle = STATUS_COLORS[item.status];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={item.name}
    >
      {/* Nombre principal del proyecto */}
      <Text style={styles.itemName}>{item.name}</Text>

      {/* Ubicación del proyecto */}
      <Text style={styles.fieldText}>📍 {item.location}</Text>

      {/* TODO: Mostrar los campos adicionales de tu dominio */}
      {/* Ejemplos:
        Construcción:
          <Text style={styles.fieldText}>Presupuesto: ${item.budget}M COP</Text>
          <Text style={styles.fieldText}>Responsable: {item.responsible}</Text>
          <Text style={styles.fieldText}>Avance: {item.progress}%</Text>
      */}

      {/* Responsable a cargo */}
      <Text style={styles.fieldText}>👷 {item.responsible}</Text>

      {/* Presupuesto en millones de pesos */}
      <Text style={styles.fieldText}>💰 ${item.budget.toLocaleString()}M COP</Text>

      {/* Barra de progreso */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${item.progress}%`,
                backgroundColor:
                  item.progress === 100 ? COLORS.success : COLORS.accent,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>{item.progress}%</Text>
      </View>

      {/* TODO: Si tu dominio tiene un badge de estado/categoría, agrégalo aquí */}
      {/* Ejemplo:
        <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
          <Text style={[styles.badgeText, { color: statusStyle.text }]}>{STATUS_LABELS[item.status]}</Text>
        </View>
      */}

      <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
        <Text style={[styles.badgeText, { color: statusStyle.text }]}>
          {STATUS_LABELS[item.status]}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  fieldText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  progressText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.weight.semibold,
    minWidth: 35,
    textAlign: 'right',
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentDim,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.accent,
    textTransform: 'capitalize',
  },
});
