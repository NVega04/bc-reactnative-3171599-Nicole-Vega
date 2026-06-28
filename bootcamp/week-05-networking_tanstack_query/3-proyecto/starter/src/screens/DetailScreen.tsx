// src/screens/DetailScreen.tsx
// Pantalla de detalle de un proyecto de construcción.
// Muestra todos los campos: ubicación, cliente, presupuesto, estado, fechas.
// Obtiene los datos frescos desde la API con useProjectById().

import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { useProjectById } from '../hooks/useProjects';
import type { ProjectStatus } from '../types';
import type { RootStackParamList } from '../navigation/types';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;

// ============================================================
// HELPERS
// ============================================================

const STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: 'Planeación',
  in_progress: 'En ejecución',
  completed: 'Finalizado',
  on_hold: 'Suspendido',
};

const STATUS_COLORS: Record<ProjectStatus, string> = {
  planning: COLORS.warning,
  in_progress: COLORS.accent,
  completed: COLORS.success,
  on_hold: COLORS.error,
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

// ============================================================
// SUB-COMPONENTE: FieldRow
// ============================================================

interface FieldRowProps {
  label: string;
  value: string;
}

function FieldRow({ label, value }: FieldRowProps): React.JSX.Element {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

// ============================================================
// PANTALLA: DetailScreen
// ============================================================

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailRouteProp>();
  const { id, name } = route.params;

  // Obtener los datos completos del proyecto desde la API
  const { data: project, isLoading, isError, refetch } = useProjectById(id);

  // ── Estado de carga ──────────────────────────────────────
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Cargando proyecto...</Text>
      </View>
    );
  }

  // ── Estado de error ──────────────────────────────────────
  if (isError || !project) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No se pudo cargar el proyecto</Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Encabezado del proyecto */}
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Text style={styles.heroLetter}>{project.name.charAt(0)}</Text>
        </View>
        <Text style={styles.title}>{project.name}</Text>
        <View style={[styles.statusPill, { backgroundColor: STATUS_COLORS[project.status] }]}>
          <Text style={styles.statusPillText}>{STATUS_LABELS[project.status]}</Text>
        </View>
        <Text style={styles.idBadge}>Proyecto #{id}</Text>
      </View>

      {/* Tarjeta con los campos del proyecto de construcción */}
      <View style={styles.fieldsCard}>
        <FieldRow label="Ubicación" value={project.location} />
        <FieldRow label="Cliente" value={project.clientName} />
        <FieldRow label="Presupuesto" value={formatCurrency(project.budget)} />
        <FieldRow label="Fecha de inicio" value={project.startDate} />
        {project.description ? (
          <View style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>Descripción</Text>
            <Text style={styles.fieldValue}>{project.description}</Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

// ============================================================
// ESTILOS
// ============================================================

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxl },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  loadingText: { ...TYPOGRAPHY.caption },
  hero: { alignItems: 'center', gap: SPACING.sm },
  heroIcon: {
    width: 88,
    height: 88,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLetter: { fontSize: 36, fontWeight: '700', color: COLORS.accent },
  title: { ...TYPOGRAPHY.h2, textAlign: 'center' },
  statusPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  statusPillText: { ...TYPOGRAPHY.label, color: COLORS.background, fontWeight: '700' },
  idBadge: { ...TYPOGRAPHY.label, textTransform: 'uppercase', letterSpacing: 1 },
  fieldsCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  fieldRow: { gap: SPACING.xs },
  fieldLabel: { ...TYPOGRAPHY.label, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldValue: { ...TYPOGRAPHY.body },
  errorText: { ...TYPOGRAPHY.h3, color: COLORS.error, textAlign: 'center' },
  retryButton: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  retryButtonText: { ...TYPOGRAPHY.body, color: COLORS.background, fontWeight: '600' },
});
