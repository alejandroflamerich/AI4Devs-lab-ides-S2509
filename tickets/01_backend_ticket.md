# Ticket 1 - Backend: API, Base de Datos y Upload

## Objetivo
Implementar el backend del sistema ATS para permitir añadir candidatos desde el formulario del reclutador.  
Debe incluir API REST, validaciones, manejo de errores, subida de CVs, y documentación Swagger.

---

## Stack y herramientas
- **Node.js + TypeScript + Express**
- **Zod** para validaciones de entrada
- **Prisma ORM** con PostgreSQL
- **Multer** para subida de archivos
- **Swagger (swagger-ui-express + zod-to-openapi)**
- **Pino** para logs estructurados
- **dotenv** para configuración
- **Docker Compose** para levantar PostgreSQL localmente

---

## Tareas principales
1. Crear servicio Express en `apps/api`.
2. Configurar conexión a PostgreSQL con Prisma.
3. Definir modelo `Candidate`:
   ```prisma
   model Candidate {
     id             String   @id @default(cuid())
     firstName      String
     lastName       String
     email          String   @unique
     phone          String
     address        String
     education      String
     workExperience String
     cvFileName     String
     cvMimeType     String
     cvSizeBytes    Int
     createdAt      DateTime @default(now())
     updatedAt      DateTime @updatedAt
   }
   ```
4. Crear migraciones y `seed.ts` con datos de ejemplo.
5. Configurar **Multer** con:
   - Tamaño máximo de archivo = 5 MB.
   - Tipos permitidos = PDF y DOCX.
   - Guardar archivos en `storage/cv` (crear si no existe).
6. Crear endpoint `POST /api/candidates`:
   - Recibe formulario `multipart/form-data`.
   - Valida campos con Zod y archivo con Multer.
   - Persiste datos con Prisma.
   - Retorna `201 { id, message: "Candidate created" }`.
7. Crear middleware de manejo de errores:
   - ZodError → 400 con detalles.
   - MulterError → 413 o 415 según caso.
   - Otros errores → 500 con mensaje claro.
8. Crear `GET /api/health` → `{ status: "ok" }`.
9. Documentar endpoints con Swagger.
10. Añadir logs con Pino (requests, errores).

---

## Validaciones
- Email válido (`z.string().email()`)
- Teléfono: regex `/^[\d+\-\s]{7,20}$/`
- Campos obligatorios: `min(1)`
- Archivo obligatorio, tipo correcto, ≤ 5MB

---

## Scripts recomendados
```bash
pnpm -C apps/api prisma:generate
pnpm -C apps/api prisma:migrate
pnpm -C apps/api db:seed
pnpm -C apps/api dev
```

---

## DoD (Definition of Done)
- [ ] Endpoint `POST /api/candidates` funcional.
- [ ] Archivos guardados correctamente.
- [ ] Validaciones completas.
- [ ] Logs funcionando.
- [ ] Swagger documenta todos los endpoints.
- [ ] Base de datos con migración lista.
- [ ] Errores bien manejados.
