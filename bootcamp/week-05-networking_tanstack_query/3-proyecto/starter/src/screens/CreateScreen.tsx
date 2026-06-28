// src/screens/CreateScreen.tsx
// Pantalla modal para registrar un nuevo proyecto de construcción.
// Formulario con campos del dominio: nombre, ubicación, cliente,
// presupuesto, estado, fecha de inicio y descripción.
// Conecta con useCreateProject() vía useMutation.

import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { useCreateProject } from '../hooks/useProjects';
import type { ProjectStatus } from '../types';
import type { RootStackParamList } from '../navigation/types';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

// ============================================================
// OPCIONES DE ESTADO DEL PROYECTO
// ============================================================

interface StatusOption {
  value: ProjectStatus;
  label: string;
}

const STATUS_OPTIONS: StatusOption[] = [
  { value: 'planning', label: 'Planeación' },
  { value: 'in_progress', label: 'En ejecución' },
  { value: 'completed', label: 'Finalizado' },
  { value: 'on_hold', label: 'Suspendido' },
];

// ============================================================
// PANTALLA: CreateScreen
// ============================================================

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  // Hook de mutación para crear el proyecto
  const { mutate: createProject, isPending } = useCreateProject();

  // Campos del formulario de obra
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [clientName, setClientName] = useState('');
  const [budget, setBudget] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('planning');
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [description, setDescription] = useState('');

  // ── Envío del formulario ──────────────────────────────────
  function handleSubmit(): void {
    // Validación: nombre y ubicación son obligatorios
    if (!name.trim() || !location.trim()) return;

    const numericBudget = Number(budget.replace(/[^0-9]/g, ''));
    const finalBudget = isNaN(numericBudget) ? 0 : numericBudget;

    createProject(
      {
        name: name.trim(),
        location: location.trim(),
        clientName: clientName.trim() || 'Cliente por asignar',
        budget: finalBudget,
        status,
        startDate,
        description: description.trim() || undefined,
      },
      {
        // Al completar la mutación (tras invalidateQueries), volver a la lista
        onSuccess: () => navigation.goBack(),
      }
    );
  }

  const canSubmit = name.trim().length > 0 && location.trim().length > 0 && !isPending;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionLabel}>Datos del nuevo proyecto</Text>

        {/* Nombre del proyecto */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>
            Nombre del proyecto{' '}
            <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ej. Torre Empresarial Norte"
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="next"
          />
        </View>

        {/* Ubicación de la obra */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>
            Ubicación{' '}
            <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder="Ej. Bogotá, Cra 15 #93-40"
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="next"
          />
        </View>

        {/* Nombre del cliente */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Cliente</Text>
          <TextInput
            style={styles.input}
            value={clientName}
            onChangeText={setClientName}
            placeholder="Ej. Constructora Andina S.A."
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="next"
          />
        </View>

        {/* Presupuesto */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Presupuesto (COP)</Text>
          <TextInput
            style={styles.input}
            value={budget}
            onChangeText={setBudget}
            placeholder="Ej. 150000000"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="numeric"
            returnKeyType="next"
          />
        </View>

        {/* Estado del proyecto — selector visual */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Estado</Text>
          <View style={styles.statusRow}>
            {STATUS_OPTIONS.map((opt) => (
              <Pressable
                key={opt.value}
                style={[
                  styles.statusChip,
                  status === opt.value && styles.statusChipActive,
                ]}
                onPress={() => setStatus(opt.value)}
              >
                <Text
                  style={[
                    styles.statusChipText,
                    status === opt.value && styles.statusChipTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Fecha de inicio */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Fecha de inicio</Text>
          <TextInput
            style={styles.input}
            value={startDate}
            onChangeText={setStartDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="next"
          />
        </View>

        {/* Descripción de la obra */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder="Detalles de la obra, especificaciones técnicas..."
            placeholderTextColor={COLORS.textMuted}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Botón de envío */}
        <Pressable
          style={[styles.button, !canSubmit && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          {isPending ? (
            <ActivityIndicator size="small" color={COLORS.background} />
          ) : (
            <Text style={styles.buttonText}>Registrar proyecto</Text>
          )}
        </Pressable>

        {/* Botón cancelar */}
        <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ============================================================
// ESTILOS
// ============================================================

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  sectionLabel: { ...TYPOGRAPHY.label, textTransform: 'uppercase', letterSpacing: 0.8 },
  field: { gap: SPACING.xs },
  fieldLabel: { ...TYPOGRAPHY.body, fontWeight: '600' },
  required: { color: COLORS.error },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  multiline: { minHeight: 96, paddingTop: SPACING.sm },
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  statusChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  statusChipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  statusChipText: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary },
  statusChipTextActive: { color: COLORS.background, fontWeight: '700' },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700', color: COLORS.background },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
