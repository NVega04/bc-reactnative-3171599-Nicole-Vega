// src/screens/CreateScreen.tsx
// Formulario para registrar un nuevo proyecto de construcción.
// Usa React Hook Form + Zod para validación y TanStack Query para la mutación.
// Dominio: Construimos SAS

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
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { projectSchema, type ProjectFormData } from '../schemas/projectSchema';
import { useCreateProject } from '../hooks/useProjects';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

// ──────────────────────────────────────────────
// PANTALLA — crear proyecto de obra
// ──────────────────────────────────────────────

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  // Configurar useForm con validación Zod
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: '', location: '', budget: 0 },
  });

  // Mutación para crear un nuevo proyecto
  const { mutate: createProject } = useCreateProject();

  // Maneja el envío del formulario: crea el proyecto y navega atrás
  function onSubmit(data: ProjectFormData): void {
    createProject(
      {
        name: data.name,
        location: data.location,
        budget: data.budget,
        userId: 1,
      },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = !isSubmitting;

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
          Registra un nuevo proyecto de obra. Todos los campos marcados con * son obligatorios.
        </Text>

        {/* Nombre del proyecto */}
        <FormField
          control={control}
          name="name"
          label="Nombre del proyecto *"
          placeholder="Ej: Residencial Los Pinos"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        {/* Ubicación de la obra */}
        <FormField
          control={control}
          name="location"
          label="Ubicación *"
          placeholder="Ej: Carrera 45 #12-34, Medellín"
          returnKeyType="next"
          errorMessage={errors.location?.message}
        />

        {/* Presupuesto de la obra */}
        <FormField
          control={control}
          name="budget"
          label="Presupuesto (COP) *"
          placeholder="0"
          keyboardType="numeric"
          returnKeyType="done"
          errorMessage={errors.budget?.message}
        />

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Crear proyecto</Text>
            }
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ──────────────────────────────────────────────
// ESTILOS
// ──────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  hint: { ...TYPOGRAPHY.caption, fontStyle: 'italic' },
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
