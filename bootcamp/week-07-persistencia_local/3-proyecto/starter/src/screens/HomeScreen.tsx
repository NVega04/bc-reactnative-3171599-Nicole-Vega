// src/screens/HomeScreen.tsx
// Lista de proyectos de construcción con soporte offline (caché AsyncStorage)
// y respeto de las preferencias del usuario (orden, modo compacto, filtro).
// Dominio: Construimos SAS.
// Esta pantalla está COMPLETAMENTE IMPLEMENTADA — es el punto de partida.

import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { HomeScreenProps } from '../navigation/types';
import { useProjects } from '../hooks/useItems';
import { usePreferences } from '../hooks/usePreferences';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Project } from '../types';

// ─── Mapeo de estado a etiqueta en español ──────────────────────────────────
const STATUS_LABEL: Record<Project['status'], string> = {
  planning: 'En planeación',
  in_progress: 'En progreso',
  completed: 'Completado',
};

// ─── Sub-componente: fila de proyecto ───────────────────────────────────────

interface ProjectRowProps {
  project: Project;
  compact: boolean;
}

function ProjectRow({ project, compact }: ProjectRowProps): React.JSX.Element {
  const presupuesto = (project.budget / 1_000_000).toFixed(0);
  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{String(project.id)}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle} numberOfLines={compact ? 1 : 2}>
          {project.name}
        </Text>
        {!compact && (
          <>
            <Text style={styles.rowLocation}>{project.location}</Text>
            <Text style={styles.rowStatus}>
              {STATUS_LABEL[project.status]} · ${presupuesto}M COP
            </Text>
          </>
        )}
      </View>
    </View>
  );
}

// ─── Pantalla ────────────────────────────────────────────────────────────────

export function HomeScreen({ navigation }: HomeScreenProps): React.JSX.Element {
  const { data, isLoading, isError, refetch, isFetching } = useProjects();
  const { sortOrder, compactMode, filterStatus } = usePreferences();

  // Aplicar ordenación y filtro desde las preferencias MMKV
  const visibleProjects = useMemo(() => {
    if (!data?.projects) return [];
    let result = [...data.projects];

    // Filtrar por estado de obra
    if (filterStatus !== 'all') {
      result = result.filter((p) => p.status === filterStatus);
    }

    // Ordenar alfabéticamente por nombre
    result.sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name),
    );

    return result;
  }, [data?.projects, sortOrder, filterStatus]);

  const renderItem = useCallback(
    ({ item }: { item: Project }) => (
      <ProjectRow project={item} compact={compactMode} />
    ),
    [compactMode],
  );

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  if (isError && !data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          No hay conexión y no hay caché disponible
        </Text>
        <Pressable style={styles.retryBtn} onPress={() => refetch()}>
          <Text style={styles.retryText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Banner offline — visible cuando los datos vienen del caché */}
      {data?.source === 'cache' && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>
            ⚠️ Sin red — mostrando datos guardados localmente
          </Text>
        </View>
      )}

      <FlatList
        data={visibleProjects}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onRefresh={refetch}
        refreshing={isFetching && !isLoading}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>
              {visibleProjects.length} proyectos · Orden:{' '}
              {sortOrder === 'asc' ? 'A→Z' : 'Z→A'}
              {compactMode ? ' · Compacto' : ''}
              {filterStatus !== 'all'
                ? ` · ${STATUS_LABEL[filterStatus]}`
                : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={TYPOGRAPHY.body}>No hay proyectos</Text>
          </View>
        }
      />
    </View>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  list: { paddingVertical: SPACING.sm },
  listHeader: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs },
  listHeaderText: { ...TYPOGRAPHY.caption },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },
  offlineBanner: {
    backgroundColor: '#78350f',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  offlineText: { ...TYPOGRAPHY.caption, color: '#fbbf24' },
  errorText: { ...TYPOGRAPHY.body, textAlign: 'center' },
  retryBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  retryText: { ...TYPOGRAPHY.body, color: '#fff', fontWeight: '700' },
  row: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  rowCompact: { paddingVertical: SPACING.sm },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  rowContent: { flex: 1, gap: 2 },
  rowTitle: { ...TYPOGRAPHY.body, fontWeight: '600' },
  rowLocation: { ...TYPOGRAPHY.caption, fontSize: 12 },
  rowStatus: { ...TYPOGRAPHY.caption, fontSize: 12, color: COLORS.warning },
});
