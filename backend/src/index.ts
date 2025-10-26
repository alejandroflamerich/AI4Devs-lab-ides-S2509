import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import multer, { MulterError } from 'multer';
import path from 'path';
import fs from 'fs';
import pino from 'pino';
import expressPino from 'express-pino-logger';
import { z, ZodError } from 'zod';
import swaggerUi from 'swagger-ui-express';

dotenv.config();
const prisma = new PrismaClient();

const app = express();
const port = Number(process.env.PORT || 3010);

// Logger
const logger = pino({ level: process.env.LOG_LEVEL || 'info' });
app.use(expressPino({ logger }));

// Allow cross-origin requests from the frontend dev server during development
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));

// Ensure storage directory exists
const storageDir = path.join(__dirname, '..', 'storage', 'cv');
fs.mkdirSync(storageDir, { recursive: true });

// Multer configuration
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, storageDir),
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
    ];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new MulterError('LIMIT_UNEXPECTED_FILE'));
  },
});

// Zod schema
const candidateSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().regex(/^[\d+\-\s]{7,20}$/),
  address: z.string().min(1),
  education: z.string().min(1),
  workExperience: z.string().min(1),
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/api/candidates', upload.single('cv'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = candidateSchema.parse(req.body);
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'CV file is required' });

    const candidate = await prisma.candidate.create({
      data: {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        email: parsed.email,
        phone: parsed.phone,
        address: parsed.address,
        education: parsed.education,
        workExperience: parsed.workExperience,
        cvFileName: file.filename,
        cvMimeType: file.mimetype,
        cvSizeBytes: file.size,
      },
    });

    logger.info({ candidateId: candidate.id }, 'Created candidate');
    return res.status(201).json({ id: candidate.id, message: 'Candidate created' });
  } catch (err) {
    next(err);
  }
});

// List candidates (basic)
app.get('/api/candidates', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.candidate.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        createdAt: true,
        cvFileName: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json(list);
  } catch (err) {
    next(err);
  }
});

// Serve CV file for a candidate (download)
app.get('/api/candidates/:id/cv', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const candidate = await prisma.candidate.findUnique({ where: { id }, select: { cvFileName: true } });
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    const filePath = path.join(storageDir, candidate.cvFileName);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'CV not found on disk' });
    return res.download(filePath, candidate.cvFileName);
  } catch (err) {
    next(err);
  }
});

// Basic Swagger doc (minimal)
const swaggerDocument = {
  openapi: '3.0.0',
  info: { title: 'LTI API', version: '1.0.0' },
  paths: {
    '/api/candidates': {
      post: {
        summary: 'Create candidate',
        requestBody: {
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  firstName: { type: 'string' },
                  lastName: { type: 'string' },
                  email: { type: 'string', format: 'email' },
                  phone: { type: 'string' },
                  address: { type: 'string' },
                  education: { type: 'string' },
                  workExperience: { type: 'string' },
                  cv: { type: 'string', format: 'binary' },
                },
                required: ['firstName', 'lastName', 'email', 'phone', 'address', 'education', 'workExperience', 'cv'],
              },
            },
          },
        },
        responses: { '201': { description: 'Created' } },
      },
    },
    '/api/health': { get: { responses: { '200': { description: 'OK' } } } },
  },
};

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Error handling
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  logger.error(err);
  if (err instanceof ZodError) {
    return res.status(400).json({ errors: err.errors });
  }
  if (err instanceof MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'File too large' });
    return res.status(415).json({ error: 'Invalid file upload' });
  }
  return res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  logger.info(`Server is running at http://localhost:${port}`);
});

export default prisma;
