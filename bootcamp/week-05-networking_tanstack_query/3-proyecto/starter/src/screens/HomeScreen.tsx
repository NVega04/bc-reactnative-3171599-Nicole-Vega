// src/screens/HomeScreen.tsx
// Pantalla principal de Construimos SAS.
// Lista de proyectos de construcción cargada desde la API.
// Maneja estados de carga, error, vacío y pull-to-refresh.

import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { useProjects } from '../hooks/useProjects';
import type { Project, ProjectStatus } from '../types';
import type { RootStackParamList } from '../navigation/types';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

// ============================================================
// HELPERS
// ============================================================

// Etiqueta legible para cada estado del proyecto
const STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: 'Planeación',
  in_progress: 'En ejecución',
  completed: 'Finalizado',
  on_hold: 'Suspendido',
};

// Color del badge según el estado de la obra
const STATUS_COLORS: Record<ProjectStatus, string> = {
  planning: COLORS.warning,
  in_progress: COLORS.accent,
  completed: COLORS.success,
  on_hold: COLORS.error,
};

// Formato de moneda en pesos colombianos
function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

// ============================================================
// SUB-COMPONENTE: ProjectCard
// ============================================================

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
}

function ProjectCard({ project, onPress }: ProjectCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
      onPress={onPress}
      testID={`project-card-${project.id}`}
    >
      {/* Avatar con la inicial del proyecto */}
      <View style={styles.cardAvatar}>
        <Text style={styles.cardAvatarText}>
          {project.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* Contenido principal de la tarjeta */}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {project.name}
        </Text>
        {/* Ubicación de la obra */}
        <Text style={styles.cardSubtitle} numberOfLines={1}>
          {project.location}
        </Text>
        {/* Presupuesto y estado en una misma línea */}
        <View style={styles.cardMeta}>
          <Text style={styles.cardBudget}>{formatCurrency(project.budget)}</Text>
          <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[project.status] }]}>
            <Text style={styles.statusText}>{STATUS_LABELS[project.status]}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

// ============================================================
// PANTALLA: HomeScreen
// ============================================================

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeNavProp>();

  // Hook que obtiene la lista de proyectos desde la API
  const { data, isLoading, isError, isFetching, refetch, error } = useProjects();

  // ── Estado de carga (primer fetch, sin caché) ────────────
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Cargando proyectos...</Text>
      </View>
    );
  }

  // ── Estado de error ──────────────────────────────────────
  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No se pudo cargar la lista de proyectos</Text>
        <Text style={styles.errorDetail}>{error?.message}</Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  // ── Renderizado de cada proyecto en la lista ────────────
  const renderItem: ListRenderItem<Project> = ({ item }) => (
    <ProjectCard
      project={item}
      onPress={() =>
        navigation.navigate('Detail', {
          id: item.id,
          name: item.name,
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      {/* Indicador de cantidad de proyectos */}
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // Pull-to-refresh: desliza hacia abajo para recargar
        onRefresh={refetch}
        refreshing={isFetching && !isLoading}
        // Estado vacío: cuando no hay proyectos registrados
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No hay proyectos de obra registrados.</Text>
          </View>
        }
        // Cabecera con el conteo de proyectos
        ListHeaderComponent={
          <Text style={styles.countLabel}>
            {data?.length ?? 0} proyecto{(data?.length ?? 0) !== 1 ? 's' : ''}
          </Text>
        }
      />
    </View>
  );
}

// ============================================================
// ESTILOS
// ============================================================

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.md, paddingBottom: SPACING.xl },
  separator: { height: SPACING.sm },
  countLabel: {
    ...TYPOGRAPHY.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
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
  cardAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardAvatarText: { ...TYPOGRAPHY.h3, color: COLORS.accent },
  cardContent: { flex: 1, gap: SPACING.xs },
  cardTitle: { ...TYPOGRAPHY.body, fontWeight: '600' },
  cardSubtitle: { ...TYPOGRAPHY.caption },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginTop: 2 },
  cardBudget: { ...TYPOGRAPHY.caption, fontWeight: '600', color: COLORS.success },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  statusText: { fontSize: 10, fontWeight: '700', color: COLORS.background },
  chevron: { ...TYPOGRAPHY.h2, color: COLORS.textMuted },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    padding: SPACING.lg,
  },
  loadingText: { ...TYPOGRAPHY.caption },
  errorText: { ...TYPOGRAPHY.h3, color: COLORS.error, textAlign: 'center' },
  errorDetail: { ...TYPOGRAPHY.caption, textAlign: 'center' },
  retryButton: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  retryButtonText: { ...TYPOGRAPHY.body, color: COLORS.background, fontWeight: '600' },
  emptyText: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'center' },
});
