// src/screens/HomeScreen.tsx
// Pantalla de lista de proyectos de Construimos SAS.
// Muestra todos los proyectos del portafolio usando un FlatList.
// Al presionar un proyecto navega al DetailScreen pasando los datos completos.

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { PROJECTS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Project } from '../types';
import type { HomeStackParamList } from '../navigation/types';

// Tipo del navigation hook para este Stack
type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

/**
 * Etiqueta visual que muestra el estado actual del proyecto.
 * El color varía según si está en planeación, ejecución, finalizado o suspendido.
 */
function StatusBadge({ status }: { status: string }): React.JSX.Element {
  const statusConfig: Record<string, { label: string; color: string }> = {
    planning: { label: 'Planeación', color: COLORS.info },
    in_progress: { label: 'En ejecución', color: COLORS.warning },
    completed: { label: 'Finalizado', color: COLORS.success },
    on_hold: { label: 'Suspendido', color: COLORS.error },
  };

  const config = statusConfig[status] ?? statusConfig.planning;

  return (
    <View style={[styles.statusBadge, { backgroundColor: config.color + '22' }]}>
      <Text style={[styles.statusText, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
}

/**
 * Formatea un valor numérico a pesos colombianos legibles.
 * Ejemplo: 18_500_000_000 → "$18.500 millones"
 */
function formatBudget(amount: number): string {
  const billions = amount / 1_000_000_000;
  return `$${billions.toFixed(billions % 1 === 0 ? 0 : 1)} mil millones`;
}

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  /**
   * Navega al DetailScreen pasando todos los datos del proyecto seleccionado.
   * Se envían como params del Stack para que el detalle los muestre sin necesidad
   * de buscarlos nuevamente en los datos de prueba.
   */
  function handleProjectPress(project: Project): void {
    navigation.navigate('HomeDetail', {
      id: project.id,
      name: project.name,
      description: project.description,
      location: project.location,
      budget: project.budget,
      status: project.status,
      startDate: project.startDate,
      endDate: project.endDate,
      client: project.client,
      category: project.category,
    });
  }

  /**
   * Renderiza cada tarjeta de proyecto en el FlatList.
   * Muestra nombre, categoría, ubicación, presupuesto y estado.
   * La tarjeta reacciona al presionar con opacidad reducida.
   */
  function renderProject({ item }: { item: Project }): React.JSX.Element {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => handleProjectPress(item)}
        testID={`item-${item.id}`}
      >
        {/* Cabecera de la tarjeta: nombre del proyecto y categoría */}
        <View style={styles.cardHeader}>
          <Text style={styles.projectName} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.categoryBadge}>{item.category}</Text>
        </View>

        {/* Cuerpo: ubicación y presupuesto */}
        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <Text style={styles.infoText} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>💰</Text>
            <Text style={styles.infoText}>{formatBudget(item.budget)}</Text>
          </View>
        </View>

        {/* Pie: estado del proyecto y flecha de navegación */}
        <View style={styles.cardFooter}>
          <StatusBadge status={item.status} />
          <Text style={styles.chevron}>{'›'}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={PROJECTS}
        keyExtractor={(project) => project.id}
        renderItem={renderProject}
        contentContainerStyle={styles.list}
        // Separador visual entre tarjetas de proyectos
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // Mensaje cuando no hay proyectos en el portafolio
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No hay proyectos registrados en el portafolio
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
  list: {
    padding: SPACING.base,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    opacity: 0.7,
    backgroundColor: COLORS.surfaceAlt,
  },
  // Cabecera: nombre y categoría
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  projectName: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
  },
  categoryBadge: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.accent,
    backgroundColor: COLORS.accentDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  // Cuerpo: ubicación y presupuesto
  cardBody: {
    marginBottom: SPACING.sm,
    gap: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  infoIcon: {
    fontSize: TYPOGRAPHY.size.sm,
  },
  infoText: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
  },
  // Pie: estado y flecha
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
  },
  chevron: {
    fontSize: TYPOGRAPHY.size.xl,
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
