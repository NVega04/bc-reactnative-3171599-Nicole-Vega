// src/screens/SavedScreen.tsx
// Pantalla de pedido de Construimos SAS: muestra los materiales
// que el usuario ha agregado al pedido desde el catálogo.
// Lee el estado directamente desde useOrderStore (sin props).
// Demuestra consistencia del store Zustand entre pestañas.

import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';

import { useOrderStore } from '../stores/savedStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Material } from '../types';

// ============================================================
// SUB-COMPONENTE: OrderItem
// ============================================================
// Tarjeta que muestra un material dentro del pedido
// con su precio, categoría y opción para removerlo.

interface OrderItemProps {
  material: Material;
  onRemove: () => void;
}

function OrderItem({ material, onRemove }: OrderItemProps): React.JSX.Element {
  const formattedPrice = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(material.price);

  return (
    <View style={styles.card}>
      <View style={styles.thumbnail}>
        <Text style={styles.thumbnailText}>{material.name.charAt(0)}</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {material.name}
        </Text>
        <Text style={styles.cardCategory} numberOfLines={1}>
          {material.category}
        </Text>
        <Text style={styles.cardPrice}>
          {formattedPrice} / {material.unit}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.removeButton, pressed && { opacity: 0.6 }]}
        onPress={onRemove}
        accessibilityLabel={`Quitar ${material.name} del pedido`}
      >
        <Text style={styles.removeButtonText}>✕</Text>
      </Pressable>
    </View>
  );
}

// ============================================================
// PANTALLA: SavedScreen — Pedido de Materiales
// ============================================================

export function SavedScreen(): React.JSX.Element {
  // Selectores individuales del store de pedido
  const materials = useOrderStore((state) => state.materials);
  const removeFromOrder = useOrderStore((state) => state.removeFromOrder);
  const clearOrder = useOrderStore((state) => state.clearOrder);

  // Calcula el total del pedido en pesos colombianos
  const totalOrder = materials.reduce((sum, m) => sum + m.price, 0);
  const formattedTotal = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(totalOrder);

  const renderItem: ListRenderItem<Material> = ({ item }) => (
    <OrderItem material={item} onRemove={() => removeFromOrder(item.id)} />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={materials}
        keyExtractor={(material) => material.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          materials.length > 0 ? (
            <View style={styles.header}>
              <Text style={styles.sectionLabel}>
                {materials.length} material{materials.length !== 1 ? 'es' : ''} en pedido
              </Text>
              <Pressable onPress={clearOrder} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Limpiar pedido</Text>
              </Pressable>
            </View>
          ) : null
        }
        ListFooterComponent={
          materials.length > 0 ? (
            <View style={styles.footer}>
              <View style={styles.footerSeparator} />
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total del pedido</Text>
                <Text style={styles.totalValue}>{formattedTotal}</Text>
              </View>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🏗️</Text>
            <Text style={styles.emptyTitle}>Pedido vacío</Text>
            <Text style={styles.emptySubtitle}>
              Explora el catálogo de materiales y agrega los que necesites para tu obra.
            </Text>
          </View>
        }
      />
    </View>
  );
}

// ============================================================
// ESTILOS
// ============================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  sectionLabel: {
    ...TYPOGRAPHY.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  clearButton: {
    padding: SPACING.xs,
  },
  clearButtonText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
  },
  separator: {
    height: SPACING.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  thumbnail: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.accent,
  },
  cardContent: {
    flex: 1,
    gap: SPACING.xs,
  },
  cardTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  cardCategory: {
    ...TYPOGRAPHY.label,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardPrice: {
    ...TYPOGRAPHY.caption,
    fontWeight: '500',
    color: COLORS.success,
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
    fontWeight: '600',
  },
  footer: {
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  footerSeparator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  totalValue: {
    ...TYPOGRAPHY.h3,
    color: COLORS.success,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl,
    gap: SPACING.md,
  },
  emptyIcon: {
    fontSize: 52,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textSecondary,
  },
  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingHorizontal: SPACING.lg,
  },
});
