# Ticket 2 - Frontend: Formulario y Accesibilidad

## Objetivo
Implementar la interfaz web para añadir candidatos al sistema ATS, cumpliendo estándares de accesibilidad y validación de datos.

---

## Stack
- React + TypeScript + Vite
- React Router
- TailwindCSS
- React Hook Form + Zod
- Axios

---

## Estructura recomendada
```
apps/web/
  src/
    routes/
      dashboard.tsx
      candidates-new.tsx
    components/
      FormField.tsx
      Alert.tsx
      Button.tsx
    lib/
      api.ts
      zodSchemas.ts
```

---

## Tareas principales
1. Crear vista **Dashboard** con botón visible “Añadir Candidato”.
2. Crear formulario en `/candidates/new` con campos:
   - Nombre
   - Apellido
   - Correo electrónico
   - Teléfono
   - Dirección
   - Educación (autocompletar sugerencias)
   - Experiencia laboral (autocompletar sugerencias)
   - CV (PDF o DOCX)
3. Validar datos con Zod + React Hook Form.
4. Enviar `FormData` a `/api/candidates` (multipart/form-data).
5. Mostrar alertas accesibles:
   - Éxito → “Candidato añadido exitosamente”.
   - Error → Mensaje claro y enfocado.
6. Mostrar errores de validación bajo cada campo con `aria-describedby`.
7. Incluir estados:
   - Botón “Guardar” deshabilitado mientras carga.
   - Mensaje accesible con `role="alert"`.
8. Estilos:
   - Diseño responsive y mobile-first.
   - Foco visible y navegación por teclado.
   - Colores con suficiente contraste.

---

## Validaciones
- Campos obligatorios no vacíos.
- Email con formato válido.
- Teléfono entre 7 y 20 dígitos.
- Archivo PDF/DOCX ≤ 5MB.
- Mostrar errores en tiempo real.

---

## Ejemplo envío con Axios
```ts
const onSubmit = async (data) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (key !== 'cv') formData.append(key, value);
  });
  if (data.cv?.[0]) formData.append('cv', data.cv[0]);

  await api.post('/candidates', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
```

---

## DoD (Definition of Done)
- [ ] Formulario validado con Zod + RHF.
- [ ] UI accesible y navegable por teclado.
- [ ] Mensajes de error y éxito visibles.
- [ ] Subida de CV funcional.
- [ ] Estilo responsive.
