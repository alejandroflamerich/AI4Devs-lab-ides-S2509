# AI Thinking Log

## Tu enfoque de trabajo con IA
- Inicio identificando tareas repetibles y de bajo nivel que la IA puede automatizar (generar archivos, plantillas, pruebas). 
- Delego a la IA la creación de plantillas de código, borradores de documentación y análisis de errores. Mantengo las decisiones arquitectónicas y la revisión crítica.
- Defino prompts con contexto (estructura del repo, objetivos del ticket) y pido iteraciones pequeñas y verificables.

## Aplicación práctica de lo aprendido
- Uso roles: le doy a la IA el rol de "pair programmer" y especifico el output exacto (archivos a crear/editar).
- Iteración: pido cambios incrementales, pruebo localmente y regreso resultados a la IA.
- Testing: automatizo comandos rápidos y pido a la IA que añada scripts y tests mínimos.

## Colaboración con la IA
- Funcionó bien generar boilerplate (README, .env.example, endpoints simples).
- La IA a veces asume detalles (versiones de dependencias); validé instalando y corrigiendo versiones manualmente.

## Decisiones técnicas y de diseño
- Backend: Express + Prisma + PostgreSQL en Docker. Uso Multer para upload y Zod para validación.
- Frontend: opté por una app ligera en `apps/web` con Vite en lugar de depender del CRA `frontend` problemático.
- Convenciones: TypeScript estricto en backend; eslint/prettier en la raíz para DX.

## Aprendizajes y próximos pasos
- Mejorar integración entre frontend y backend (formularios que envíen FormData y manejo de errores).
- Añadir tests end-to-end para flujos clave.

## Checklist
- [ ] CTA visible en dashboard
- [ ] Formulario validado
- [ ] Carga de CV
- [ ] Mensajes accesibles
- [ ] Manejo de errores claro
- [ ] Accesibilidad y responsive

