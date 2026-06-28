// src/screens/HomeScreen.tsx
// Pantalla principal de Construimos SAS: catálogo de materiales de construcción.
// Muestra la lista de materiales disponibles con navegación al detalle.

import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { MATERIALS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Material } from '../types';
import type { HomeStackParamList } from '../navigation/types';

type HomeScreenNavProp = NativeStackNavigationProp<HomeStackParamList, 'HomeList'>;

// ============================================================
// SUB-COMPONENTE: ItemCard
// ============================================================
// Tarjeta que muestra la información resumida de un material de construcción:
// nombre, categoría, precio y unidad de medida.

interface ItemCardProps {
  material: Material;
  onPress: () => void;
}

function ItemCard({ material, onPress }: ItemCardProps): React.JSX.Element {
  // Formatea el precio a pesos colombianos
  const formattedPrice = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(material.price);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      testID={`item-card-${material.id}`}
    >
      {/* Thumbnail con la primera letra del material */}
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
        <View style={styles.cardMeta}>
          <Text style={styles.cardPrice}>{formattedPrice}</Text>
          <Text style={styles.cardUnit}> / {material.unit}</Text>
        </View>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

// ============================================================
// PANTALLA: HomeScreen — Catálogo de Construimos SAS
// ============================================================

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavProp>();
  const materials = MATERIALS;

  const renderItem: ListRenderItem<Material> = ({ item }) => (
    <ItemCard
      material={item}
      onPress={() =>
        navigation.navigate('HomeDetail', {
          id: item.id,
          name: item.name,
          price: item.price,
          category: item.category,
          unit: item.unit,
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={materials}
        keyExtractor={(material) => material.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // Encabezado del catálogo: total de materiales disponibles
        ListHeaderComponent={
          <Text style={styles.sectionLabel}>
            {materials.length} material{materials.length !== 1 ? 'es' : ''} disponibles
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay materiales disponibles en el catálogo.</Text>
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
  },
  sectionLabel: {
    ...TYPOGRAPHY.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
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
  cardPressed: {
    opacity: 0.7,
  },
  thumbnail: {
    width: 48,
    height: 48,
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
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  cardPrice: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.success,
  },
  cardUnit: {
    ...TYPOGRAPHY.caption,
  },
  chevron: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textMuted,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    textAlign: 'center',
    marginTop: SPACING.xl,
    color: COLORS.textSecondary,
  },
});
