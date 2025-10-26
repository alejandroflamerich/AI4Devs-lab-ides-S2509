# Ticket 3 - DX, Documentación y AI Thinking Log

## Objetivo
Mejorar la experiencia de desarrollo (DX), documentar pasos de instalación y registrar el proceso de pensamiento con IA.

---

## Tareas
1. Configurar ESLint + Prettier + TypeScript strict.
2. Crear `.env.example` con:
   ```env
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ats?schema=public
   MAX_CV_SIZE_MB=5
   UPLOAD_DIR=storage/cv
   ```
3. Crear `README.md` con pasos:
   ```bash
   pnpm i
   docker compose up -d
   pnpm -C apps/api prisma:generate
   pnpm -C apps/api prisma:migrate
   pnpm -C apps/api db:seed
   pnpm -C apps/api dev
   pnpm -C apps/web dev
   ```
4. Crear archivo **ai-thinking-log.md** en la raíz.

---

## Estructura sugerida de ai-thinking-log.md
```
# AI Thinking Log

## Tu enfoque de trabajo con IA
- Cómo abordo el proyecto desde cero.
- Qué delego a la IA y qué hago manualmente.
- Cómo defino el nivel de detalle del prompt.

## Aplicación práctica de lo aprendido
- Técnicas usadas (roles, iteraciones, testing, refinamiento).
- Cambios en la escritura de prompts.

## Colaboración con la IA
- Qué funcionó bien o sorprendió.
- Qué no entendió la IA y cómo lo corregí.

## Decisiones técnicas y de diseño
- Backend, frontend, base de datos.
- Convenciones, dependencias, arquitectura.

## Aprendizajes y próximos pasos
- Qué descubrí sobre mi forma de trabajar con IA.
- Qué mejoraré en el siguiente ejercicio.

## Checklist
- [ ] CTA visible en dashboard
- [ ] Formulario validado
- [ ] Carga de CV
- [ ] Mensajes accesibles
- [ ] Manejo de errores claro
- [ ] Accesibilidad y responsive
```
---

## DoD
- [ ] ESLint y Prettier funcionando.
- [ ] `.env.example` presente.
- [ ] `README.md` con pasos funcionales.
- [ ] `ai-thinking-log.md` completo.
