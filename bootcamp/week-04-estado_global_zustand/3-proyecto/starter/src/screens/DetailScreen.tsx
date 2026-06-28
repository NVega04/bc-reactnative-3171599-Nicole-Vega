// src/screens/DetailScreen.tsx
// Pantalla de detalle de Construimos SAS: información completa de un material
// y botón para agregarlo o quitarlo del pedido usando el store Zustand.
// Demuestra el estado compartido entre pestañas sin prop drilling.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';

import { MATERIALS } from '../data/mockData';
import { useOrderStore } from '../stores/savedStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';

type DetailRouteProp = RouteProp<HomeStackParamList, 'HomeDetail'>;

// ============================================================
// PANTALLA: DetailScreen — Detalle del Material
// ============================================================

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailRouteProp>();
  const { id, name, price, category, unit } = route.params;

  // Buscar el material completo en el catálogo para obtener su descripción y stock
  const material = MATERIALS.find((m) => m.id === id);

  // ──────────────────────────────────────────────────────────
  // Selectores del store de pedido (individuales para evitar re-renders)
  // ──────────────────────────────────────────────────────────
  const isMaterialInOrder = useOrderStore((state) => state.isMaterialInOrder);
  const addToOrder = useOrderStore((state) => state.addToOrder);
  const removeFromOrder = useOrderStore((state) => state.removeFromOrder);

  const isInOrder = isMaterialInOrder(id);

  // Formatea el precio a pesos colombianos
  const formattedPrice = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price);

  // Alternar: agrega al pedido si no está, o lo remueve si ya está
  const handleToggleOrder = (): void => {
    if (!material) return;
    if (isInOrder) {
      removeFromOrder(id);
    } else {
      addToOrder(material);
    }
  };

  return (
    <View style={styles.container}>
      {/* Ícono del material */}
      <View style={styles.hero}>
        <Text style={styles.heroLetter}>{name.charAt(0)}</Text>
      </View>

      {/* Información detallada del material */}
      <View style={styles.info}>
        <Text style={styles.title}>{name}</Text>

        {/* Etiqueta de categoría */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{category}</Text>
        </View>

        {/* Descripción del material */}
        {material?.description ? (
          <Text style={styles.description}>{material.description}</Text>
        ) : null}

        {/* Ficha técnica con campos del dominio de construcción */}
        <View style={styles.specs}>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Precio</Text>
            <Text style={styles.specValue}>{formattedPrice}</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Unidad</Text>
            <Text style={styles.specValue}>{unit}</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Stock disponible</Text>
            <Text style={[styles.specValue, material?.stock === 0 && styles.specValueOut]}>
              {material?.stock ?? '—'}
            </Text>
          </View>
        </View>
      </View>

      {/* ──────────────────────────────────────────────────── */}
      {/* BOTÓN AGREGAR / QUITAR DEL PEDIDO — conectado al store */}
      {/* ──────────────────────────────────────────────────── */}
      {/* El badge del tab "Pedido" se actualiza automáticamente
          al modificar el store, sin necesidad de props ni callbacks. */}
      <Pressable
        style={({ pressed }) => [
          styles.orderButton,
          isInOrder && styles.orderButtonActive,
          pressed && styles.orderButtonPressed,
        ]}
        onPress={handleToggleOrder}
        testID="save-button"
      >
        <Text style={[styles.orderButtonText, isInOrder && styles.orderButtonTextActive]}>
          {isInOrder ? '✓  En pedido' : '+  Agregar al pedido'}
        </Text>
      </Pressable>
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
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  hero: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  heroLetter: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.accent,
  },
  info: {
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.h2,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  badgeText: {
    ...TYPOGRAPHY.label,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginTop: SPACING.sm,
  },
  specs: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    gap: SPACING.sm,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specLabel: {
    ...TYPOGRAPHY.caption,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  specValue: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  specValueOut: {
    color: COLORS.error,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  orderButton: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.accent,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: 'auto',
  },
  orderButtonActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  orderButtonPressed: {
    opacity: 0.7,
  },
  orderButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.accent,
  },
  orderButtonTextActive: {
    color: COLORS.background,
  },
});
