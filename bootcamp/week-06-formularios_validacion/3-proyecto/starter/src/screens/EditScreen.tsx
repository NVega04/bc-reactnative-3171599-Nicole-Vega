// src/screens/EditScreen.tsx
// Formulario para editar un proyecto de construcción existente.
// Carga los datos del servidor y rellena el formulario con defaultValues.
// Usa el patrón reset() + useEffect para precargar los campos.
// Dominio: Construimos SAS

import React, { useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { projectSchema, type ProjectFormData } from '../schemas/projectSchema';
import { useProjectById, useUpdateProject } from '../hooks/useProjects';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

// ──────────────────────────────────────────────
// PANTALLA — editar proyecto de obra
// ──────────────────────────────────────────────

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  // Obtener el proyecto actual desde el servidor
  const { data: project, isLoading } = useProjectById(id);

  // Configurar useForm con validación Zod
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: '', location: '', budget: 0 },
  });

  // Cuando el proyecto se carga del servidor, rellenar el formulario
  useEffect(() => {
    if (project) {
      reset({
        name: project.name,
        location: project.location,
        budget: project.budget,
      });
    }
  }, [project, reset]);

  // Mutación para actualizar un proyecto existente
  const { mutate: updateProject, isPending } = useUpdateProject();

  // Maneja el envío del formulario: actualiza el proyecto y navega atrás
  function onSubmit(data: ProjectFormData): void {
    updateProject(
      {
        id: Number(id),
        name: data.name,
        location: data.location,
        budget: data.budget,
      },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = !isSubmitting && !isPending && isDirty;

  // Mientras carga los datos del servidor, mostrar indicador
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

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
          Los campos se rellenan automáticamente con los datos actuales del proyecto.
          Modifica lo que necesites y guarda.
        </Text>

        {/* Nombre del proyecto */}
        <FormField
          control={control}
          name="name"
          label="Nombre del proyecto *"
          placeholder="Nombre del proyecto…"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        {/* Ubicación de la obra */}
        <FormField
          control={control}
          name="location"
          label="Ubicación *"
          placeholder="Ubicación de la obra…"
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
            {isSubmitting || isPending
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Guardar cambios</Text>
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
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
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
