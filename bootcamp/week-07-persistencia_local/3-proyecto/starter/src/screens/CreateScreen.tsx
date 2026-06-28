// src/screens/CreateScreen.tsx
// Formulario para registrar un nuevo proyecto de obra.
// Dominio: Construimos SAS — construcción.
// Reutilizado de semana 06 — ya implementado con RHF + Zod.

import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { projectSchema, type ProjectFormData } from '../schemas/itemSchema';
import { useCreateProject } from '../hooks/useItems';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

const STATUS_OPTIONS: { value: ProjectFormData['status']; label: string }[] = [
  { value: 'planning', label: 'En planeación' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'completed', label: 'Completado' },
];

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      description: '',
      budget: 0,
      location: '',
      status: 'planning',
    },
  });

  const { mutate: createProject, isPending } = useCreateProject();

  function onSubmit(data: ProjectFormData): void {
    createProject(
      {
        name: data.name,
        description: data.description ?? '',
        budget: data.budget,
        location: data.location,
        status: data.status,
        managerId: 1, // Valor fijo para el backend de práctica
      },
      { onSuccess: () => navigation.goBack() },
    );
  }

  const canSubmit = !isSubmitting && !isPending;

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
        <Text style={styles.hint}>
          Registra un nuevo proyecto de obra para Construimos SAS.
        </Text>

        <FormField
          control={control}
          name="name"
          label="Nombre del proyecto *"
          placeholder="Ej: Torres del Parque"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Descripción"
          placeholder="Descripción opcional del proyecto…"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          errorMessage={errors.description?.message}
        />

        <FormField
          control={control}
          name="location"
          label="Ubicación *"
          placeholder="Ej: Cra 45 #12-34, Medellín"
          returnKeyType="next"
          errorMessage={errors.location?.message}
        />

        <FormField
          control={control}
          name="budget"
          label="Presupuesto (COP) *"
          placeholder="Ej: 250000000"
          keyboardType="numeric"
          returnKeyType="next"
          errorMessage={errors.budget?.message}
        />

        {/* Selector de estado de obra con Controller */}
        <View style={styles.field}>
          <Text style={styles.label}>Estado *</Text>
          <Controller
            control={control}
            name="status"
            render={({ field: { onChange, value } }) => (
              <View style={styles.statusRow}>
                {STATUS_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt.value}
                    style={[
                      styles.statusOption,
                      value === opt.value && styles.statusOptionActive,
                    ]}
                    onPress={() => onChange(opt.value)}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        value === opt.value && styles.statusTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          />
          {errors.status?.message && (
            <Text style={styles.fieldError}>{errors.status.message}</Text>
          )}
        </View>

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting || isPending ? (
              <ActivityIndicator size="small" color={COLORS.background} />
            ) : (
              <Text style={styles.buttonText}>Registrar proyecto</Text>
            )}
          </Pressable>

          <Pressable
            style={styles.cancel}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: {
    padding: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  hint: { ...TYPOGRAPHY.caption, fontStyle: 'italic' },
  field: { gap: SPACING.xs },
  label: { ...TYPOGRAPHY.label },
  statusRow: { flexDirection: 'row', gap: SPACING.xs },
  statusOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  statusOptionActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  statusText: { ...TYPOGRAPHY.caption },
  statusTextActive: { color: COLORS.background, fontWeight: '700' },
  fieldError: { fontSize: 12, color: COLORS.danger, minHeight: 16 },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700' },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
