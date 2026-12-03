import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  GeminiServiceError,
  adaptCareerRoadmap,
  analyseStudentInterests,
  chatWithCareerMentor,
  generateCareerRecommendations,
  generateCareerRoadmap,
  generateLearningPlan,
  generateProjectIdeas,
  generateWeeklyActionPlan,
  identifySkillGaps,
} from './server/geminiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    });
  });

  const handleAiRoute =
    (handler: (body: any) => Promise<unknown>) => async (req: Request, res: Response) => {
      try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
          res.status(400).json({ error: 'Request body must be a valid JSON object.' });
          return;
        }
        const data = await handler(req.body);
        res.json(data);
      } catch (err) {
        if (err instanceof GeminiServiceError) {
          res.status(err.statusCode).json({ error: err.message });
          return;
        }
        const message = err instanceof Error ? err.message : 'Unexpected server error';
        res.status(500).json({ error: message });
      }
    };

  app.post(
    '/api/ai/career-recommendations',
    handleAiRoute(async (body) => {
      if (!body.profile || !Array.isArray(body.answers) || body.answers.length === 0) {
        throw new GeminiServiceError('Profile and assessment answers are required.', 400);
      }
      return generateCareerRecommendations(body);
    })
  );

  app.post(
    '/api/ai/analyse-interests',
    handleAiRoute(async (body) => {
      if (!body.profile) {
        throw new GeminiServiceError('Student profile is required.', 400);
      }
      return analyseStudentInterests(body);
    })
  );

  app.post(
    '/api/ai/career-roadmap',
    handleAiRoute(async (body) => {
      if (!body.profile || typeof body.targetCareer !== 'string' || !body.targetCareer.trim()) {
        throw new GeminiServiceError('Student profile and target career are required.', 400);
      }
      return generateCareerRoadmap(body);
    })
  );

  app.post(
    '/api/ai/adapt-roadmap',
    handleAiRoute(async (body) => {
      if (
        !body.profile ||
        typeof body.targetCareer !== 'string' ||
        !Array.isArray(body.existingMilestones) ||
        typeof body.adaptationReason !== 'string'
      ) {
        throw new GeminiServiceError('Profile, target career, milestones, and adaptation reason are required.', 400);
      }
      return adaptCareerRoadmap(body);
    })
  );

  app.post(
    '/api/ai/learning-plan',
    handleAiRoute(async (body) => {
      if (!body.profile || typeof body.targetCareer !== 'string' || !body.targetCareer.trim()) {
        throw new GeminiServiceError('Profile and target career are required.', 400);
      }
      return generateLearningPlan({
        profile: body.profile,
        targetCareer: body.targetCareer,
        currentSkills: Array.isArray(body.currentSkills) ? body.currentSkills : [],
      });
    })
  );

  app.post(
    '/api/ai/skill-gaps',
    handleAiRoute(async (body) => {
      if (!body.profile || typeof body.targetCareer !== 'string' || !body.targetCareer.trim()) {
        throw new GeminiServiceError('Profile and target career are required.', 400);
      }
      return identifySkillGaps({
        profile: body.profile,
        targetCareer: body.targetCareer,
        currentSkills: Array.isArray(body.currentSkills) ? body.currentSkills : [],
      });
    })
  );

  app.post(
    '/api/ai/project-ideas',
    handleAiRoute(async (body) => {
      if (!body.profile || typeof body.targetCareer !== 'string' || !body.targetCareer.trim()) {
        throw new GeminiServiceError('Profile and target career are required.', 400);
      }
      return generateProjectIdeas({
        profile: body.profile,
        targetCareer: body.targetCareer,
        currentSkills: Array.isArray(body.currentSkills) ? body.currentSkills : [],
        difficulty: typeof body.difficulty === 'string' ? body.difficulty : 'Beginner',
        availableTime: typeof body.availableTime === 'string' ? body.availableTime : '2 weeks',
      });
    })
  );

  app.post(
    '/api/ai/weekly-plan',
    handleAiRoute(async (body) => {
      if (!body.profile || typeof body.targetCareer !== 'string' || !body.targetCareer.trim()) {
        throw new GeminiServiceError('Profile and target career are required.', 400);
      }
      return generateWeeklyActionPlan({
        profile: body.profile,
        targetCareer: body.targetCareer,
        dailyMinutes: Number(body.dailyMinutes) || 45,
        incompleteMilestones: Array.isArray(body.incompleteMilestones) ? body.incompleteMilestones : [],
        activeProjects: Array.isArray(body.activeProjects) ? body.activeProjects : [],
        currentSkills: Array.isArray(body.currentSkills) ? body.currentSkills : [],
      });
    })
  );

  app.post(
    '/api/ai/mentor-chat',
    handleAiRoute(async (body) => {
      if (typeof body.message !== 'string' || !body.message.trim() || !body.studentSnapshot) {
        throw new GeminiServiceError('Message and student snapshot are required.', 400);
      }
      if (body.message.length > 3000) {
        throw new GeminiServiceError('Message is too long (maximum 3000 characters).', 400);
      }
      return chatWithCareerMentor({
        message: body.message.trim(),
        history: Array.isArray(body.history) ? body.history : [],
        studentSnapshot: body.studentSnapshot,
      });
    })
  );

  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.join(__dirname, 'dist'));
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerOS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start CareerOS server:', err);
  process.exit(1);
});
