// src/screens/SettingsScreen.tsx
// Pantalla de ajustes con preferencias persistidas en MMKV
// y un dato sensible persistido con Expo SecureStore.
// Dominio: Construimos SAS — construcción.
//
// Esta es la pantalla CLAVE de la semana 07.
// El estudiante debe implementar los TODOs para hacer funcionar
// la persistencia real en lugar de los valores hardcodeados.

import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

// TODO semana 07: importar SecureStore
// import * as SecureStore from 'expo-secure-store';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { usePreferences, type FilterStatus } from '../hooks/usePreferences';

// ============================================================
// Clave para el dato sensible (SecureStore)
// Dominio Construimos SAS: código de acceso a la obra
// ============================================================
const SENSITIVE_KEY = 'site_access_code';
const MOCK_SENSITIVE = 'CONSTRU-2025-ALPHA';

// ─── Etiquetas para los filtros de estado ───────────────────────────────────
const FILTER_OPTIONS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'planning', label: 'En planeación' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'completed', label: 'Completados' },
];

export function SettingsScreen(): React.JSX.Element {
  const {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
    projectsPerPage,
    setProjectsPerPage,
    filterStatus,
    setFilterStatus,
  } = usePreferences();

  // Estado local para mostrar si el dato sensible está guardado
  const [isSaved, setIsSaved] = useState(false);
  const [maskedValue, setMaskedValue] = useState<string | null>(null);

  // ============================================================
  // Función para guardar el código de acceso con SecureStore
  // ============================================================
  async function handleSaveSensitive(): Promise<void> {
    // TODO: reemplaza el alert con SecureStore.setItemAsync
    //
    // await SecureStore.setItemAsync(SENSITIVE_KEY, MOCK_SENSITIVE);

    Alert.alert(
      '⚠️ Pendiente',
      'Implementa SecureStore.setItemAsync para guardar el código de acceso a obra.',
    );

    // Una vez implementado, descomenta:
    // setIsSaved(true);
  }

  // ============================================================
  // Función para leer el código de acceso desde SecureStore
  // ============================================================
  async function handleReadSensitive(): Promise<void> {
    // TODO: reemplaza con SecureStore.getItemAsync
    //
    // const value = await SecureStore.getItemAsync(SENSITIVE_KEY);
    // if (value) {
    //   // Mostrar solo primeros/últimos caracteres (nunca el valor completo en UI)
    //   const masked = value.slice(0, 3) + '•••' + value.slice(-3);
    //   setMaskedValue(masked);
    // } else {
    //   Alert.alert('No encontrado', 'No hay código de acceso guardado aún.');
    // }

    Alert.alert(
      '⚠️ Pendiente',
      'Implementa SecureStore.getItemAsync para leer el código de acceso.',
    );
  }

  // ============================================================
  // Función para eliminar el código de acceso de SecureStore
  // ============================================================
  async function handleDeleteSensitive(): Promise<void> {
    // TODO: reemplaza con SecureStore.deleteItemAsync
    //
    // await SecureStore.deleteItemAsync(SENSITIVE_KEY);
    // setIsSaved(false);
    // setMaskedValue(null);
    // Alert.alert('Eliminado', 'El código de acceso fue removido de SecureStore.');

    Alert.alert(
      '⚠️ Pendiente',
      'Implementa SecureStore.deleteItemAsync para eliminar el código de acceso.',
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* ──────────────────────────────────────────────────────
          SECCIÓN MMKV — Preferencias de la app
      ────────────────────────────────────────────────────── */}
      <Text style={styles.sectionTitle}>Preferencias de obra</Text>
      <Text style={styles.sectionHint}>
        Estos valores se persisten con MMKV. Cambian en tiempo real sin
        necesidad de pulsar "Guardar".
      </Text>

      {/* Preferencia: Modo compacto */}
      <View style={styles.row}>
        <View style={styles.rowInfo}>
          <Text style={styles.rowLabel}>Modo compacto</Text>
          <Text style={styles.rowDesc}>
            Muestra menos información por proyecto en la lista
          </Text>
        </View>

        {/* TODO: este Switch ya cambia compactMode en el store.
             Para que persista en MMKV, implementa useMMKVBoolean
             dentro de usePreferences. */}
        <Switch
          value={compactMode}
          onValueChange={(v) => setCompactMode(v)}
          trackColor={{ false: COLORS.border, true: COLORS.accent }}
          thumbColor={COLORS.background}
        />
      </View>

      {/* Preferencia: Orden de la lista */}
      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Orden de proyectos</Text>
        <View style={styles.segmented}>
          {(['asc', 'desc'] as const).map((opt) => (
            <Pressable
              key={opt}
              style={[
                styles.segment,
                sortOrder === opt && styles.segmentActive,
              ]}
              onPress={() => setSortOrder(opt)}
            >
              <Text
                style={[
                  styles.segmentText,
                  sortOrder === opt && styles.segmentTextActive,
                ]}
              >
                {opt === 'asc' ? 'A → Z' : 'Z → A'}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          {/* TODO: implementa useMMKVString en usePreferences para
              que este valor persista entre sesiones. */}
          Valor actual:{' '}
          <Text style={styles.mono}>
            {sortOrder === 'asc' ? 'ascendente' : 'descendente'}
          </Text>
        </Text>
      </View>

      {/* Preferencia: Proyectos por página */}
      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Proyectos por página</Text>
        <View style={styles.segmented}>
          {([5, 10, 20] as const).map((n) => (
            <Pressable
              key={n}
              style={[
                styles.segment,
                projectsPerPage === n && styles.segmentActive,
              ]}
              onPress={() => setProjectsPerPage(n)}
            >
              <Text
                style={[
                  styles.segmentText,
                  projectsPerPage === n && styles.segmentTextActive,
                ]}
              >
                {n}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          {/* TODO: implementa useMMKVNumber en usePreferences para
              que este valor también persista. */}
          Valor actual: <Text style={styles.mono}>{projectsPerPage}</Text>
        </Text>
      </View>

      {/* Preferencia: Filtrar por estado de obra */}
      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Filtrar por estado</Text>
        <View style={styles.segmentedScroll}>
          {FILTER_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              style={[
                styles.segment,
                filterStatus === opt.value && styles.segmentActive,
              ]}
              onPress={() => setFilterStatus(opt.value)}
            >
              <Text
                style={[
                  styles.segmentText,
                  filterStatus === opt.value && styles.segmentTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          {/* TODO: implementa useMMKVString para filterStatus en usePreferences. */}
          Valor actual: <Text style={styles.mono}>{filterStatus}</Text>
        </Text>
      </View>

      {/* ──────────────────────────────────────────────────────
          SECCIÓN SecureStore — Dato sensible de obra
      ────────────────────────────────────────────────────── */}
      <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
        Seguridad de obra (SecureStore)
      </Text>
      <Text style={styles.sectionHint}>
        SecureStore cifra el valor en Keychain (iOS) o Keystore (Android). El
        código de acceso a la obra nunca se muestra en texto plano.
      </Text>

      <Text style={styles.rowDesc}>
        Clave:{' '}
        <Text style={styles.mono}>{SENSITIVE_KEY}</Text>
      </Text>

      {maskedValue && (
        <View style={styles.maskedContainer}>
          <Text style={styles.rowLabel}>
            Código de acceso (enmascarado):
          </Text>
          <Text style={styles.maskedValue}>{maskedValue}</Text>
        </View>
      )}

      <View style={styles.secureActions}>
        <Pressable style={styles.btnSecure} onPress={handleSaveSensitive}>
          <Text style={styles.btnSecureText}>💾 Guardar código</Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnSecureAlt]}
          onPress={handleReadSensitive}
        >
          <Text style={[styles.btnSecureText, { color: COLORS.accent }]}>
            🔍 Leer código
          </Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnDanger]}
          onPress={handleDeleteSensitive}
        >
          <Text style={[styles.btnSecureText, { color: COLORS.danger }]}>
            🗑️ Eliminar
          </Text>
        </Pressable>
      </View>

      {/* Nota pedagógica */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡{' '}
          <Text style={{ fontWeight: '700' }}>Tip:</Text> En Construimos SAS,
          el código de acceso a obra se guarda en SecureStore porque es un dato
          sensible. Nunca se almacena en AsyncStorage ni MMKV sin cifrar.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.sm,
  },

  sectionTitle: { ...TYPOGRAPHY.title, marginBottom: SPACING.xs },
  sectionHint: {
    ...TYPOGRAPHY.caption,
    marginBottom: SPACING.md,
    fontStyle: 'italic',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
  },
  rowColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  rowInfo: { flex: 1, marginRight: SPACING.md },
  rowLabel: { ...TYPOGRAPHY.body, fontWeight: '600' },
  rowDesc: { ...TYPOGRAPHY.caption, marginTop: 2 },
  mono: { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },

  segmented: { flexDirection: 'row', gap: SPACING.xs, flexWrap: 'wrap' },
  segmentedScroll: {
    flexDirection: 'row',
    gap: SPACING.xs,
    flexWrap: 'wrap',
  },
  segment: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  segmentActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  segmentText: { ...TYPOGRAPHY.caption },
  segmentTextActive: { color: COLORS.background, fontWeight: '700' },

  maskedContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  maskedValue: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.accent,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },

  secureActions: { flexDirection: 'row', gap: SPACING.sm },
  btnSecure: {
    flex: 1,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  btnSecureAlt: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  btnDanger: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  btnSecureText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.background,
  },

  infoBox: {
    backgroundColor: COLORS.surface,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  infoText: { ...TYPOGRAPHY.caption },
});
