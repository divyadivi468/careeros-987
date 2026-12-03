import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const MODEL_NAME = 'gemini-4-hydrogen';

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new GeminiServiceError(
      'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.',
      400
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export class GeminiServiceError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = 'GeminiServiceError';
    this.statusCode = statusCode;
  }
}

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (error instanceof GeminiServiceError && error.statusCode < 500) {
        throw error;
      }
      const message = error instanceof Error ? error.message : String(error);
      if (
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID') ||
        message.includes('403') ||
        message.includes('400')
      ) {
        throw new GeminiServiceError(
          'Gemini API request was rejected. Please verify your GEMINI_API_KEY in Settings > Secrets.',
          403
        );
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
      }
    }
  }
  const finalMsg = lastError instanceof Error ? lastError.message : 'Failed to reach Gemini AI service.';
  throw new GeminiServiceError(finalMsg, 502);
}

const VERIFIED_LEARNING_DOMAINS: { domain: string; fallbackUrl: string }[] = [
  { domain: 'developer.mozilla.org', fallbackUrl: 'https://developer.mozilla.org/en-US/docs/Learn' },
  { domain: 'freecodecamp.org', fallbackUrl: 'https://www.freecodecamp.org/learn/' },
  { domain: 'docs.python.org', fallbackUrl: 'https://docs.python.org/3/tutorial/' },
  { domain: 'nptel.ac.in', fallbackUrl: 'https://nptel.ac.in/' },
  { domain: 'khanacademy.org', fallbackUrl: 'https://www.khanacademy.org/' },
  { domain: 'cs50.harvard.edu', fallbackUrl: 'https://cs50.harvard.edu/x/' },
  { domain: 'roadmap.sh', fallbackUrl: 'https://roadmap.sh/' },
  { domain: 'react.dev', fallbackUrl: 'https://react.dev/learn' },
  { domain: 'kaggle.com', fallbackUrl: 'https://www.kaggle.com/learn' },
  { domain: 'git-scm.com', fallbackUrl: 'https://git-scm.com/doc' },
  { domain: 'swayam.gov.in', fallbackUrl: 'https://swayam.gov.in/' },
  { domain: 'coursera.org', fallbackUrl: 'https://www.coursera.org/' },
  { domain: 'edx.org', fallbackUrl: 'https://www.edx.org/' },
  { domain: 'w3schools.com', fallbackUrl: 'https://www.w3schools.com/' },
  { domain: 'geeksforgeeks.org', fallbackUrl: 'https://www.geeksforgeeks.org/' },
];

function sanitizeVerifiedUrl(rawUrl: unknown): string {
  if (typeof rawUrl !== 'string') return 'https://roadmap.sh/';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return 'https://roadmap.sh/';
    const host = parsed.hostname.toLowerCase();
    const matched = VERIFIED_LEARNING_DOMAINS.find(
      (entry) => host === entry.domain || host.endsWith('.' + entry.domain)
    );
    if (matched) {
      return parsed.toString();
    }
    return 'https://roadmap.sh/';
  } catch {
    return 'https://roadmap.sh/';
  }
}

function parseJsonSafe<T>(rawText: string | undefined, contextLabel: string): T {
  if (!rawText || !rawText.trim()) {
    throw new GeminiServiceError(`Empty AI response while generating ${contextLabel}.`, 502);
  }
  try {
    return JSON.parse(rawText.trim()) as T;
  } catch {
    throw new GeminiServiceError(`Structured JSON parse failed for ${contextLabel}. Please retry.`, 502);
  }
}

function summarizeProfile(profile: Record<string, any>): string {
  return JSON.stringify(
    {
      name: profile?.name || 'Student',
      ageRange: profile?.ageRange || 'Not specified',
      educationLevel: profile?.educationLevel || 'Engineering Student',
      classOrYear: profile?.classOrYear || 'Year 1',
      location: profile?.location || 'India',
      stream: profile?.stream || 'General',
      subjects: Array.isArray(profile?.subjects) ? profile.subjects.slice(0, 12) : [],
      strongSubjects: Array.isArray(profile?.strongSubjects) ? profile.strongSubjects.slice(0, 8) : [],
      improvementAreas: Array.isArray(profile?.improvementAreas) ? profile.improvementAreas.slice(0, 8) : [],
      interests: Array.isArray(profile?.interests) ? profile.interests.slice(0, 10) : [],
      preferences: profile?.preferences || {},
      aspirations: profile?.aspirations || {},
      challenges: Array.isArray(profile?.challenges) ? profile.challenges.slice(0, 8) : [],
      targetCareer: profile?.targetCareer || null,
      weeklyAvailableHours: profile?.weeklyAvailableHours || 8,
    },
    null,
    2
  );
}

export async function generateCareerRecommendations(input: {
  profile: Record<string, any>;
  answers: { questionId: string; questionPrompt: string; selectedLabel: string }[];
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analyze this student profile and their 14-question career discovery assessment responses to recommend 5 suitable career directions.

STUDENT PROFILE:
${summarizeProfile(input.profile)}

ASSESSMENT ANSWERS:
${JSON.stringify(input.answers, null, 2)}`,
      config: {
        systemInstruction:
          'You are CareerOS, an inclusive career guidance architect for students in India (from Class 10 through college placements). Base recommendations holistically on ALL assessment answers and profile context—never on a single answer. Never make assumptions about intelligence, socioeconomic background, or guarantee employment. Clearly frame recommendations as exploratory guidance. Adapt education paths appropriately to their current education level (Class 10 stream choices, Intermediate degree options without claiming one mandatory entrance route, or college/placement skills).',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysisSummary: { type: Type.STRING },
            topStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            disclaimer: { type: Type.STRING },
            recommendedCareers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  compatibilityScore: { type: Type.INTEGER },
                  reason: { type: Type.STRING },
                  interestCompatibility: { type: Type.STRING },
                  educationPath: { type: Type.STRING },
                  requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  industries: { type: Type.ARRAY, items: { type: Type.STRING } },
                  beginnerActions: { type: Type.ARRAY, items: { type: Type.STRING } },
                  alternativePathways: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'title',
                  'compatibilityScore',
                  'reason',
                  'interestCompatibility',
                  'educationPath',
                  'requiredSkills',
                  'industries',
                  'beginnerActions',
                  'alternativePathways',
                ],
              },
            },
          },
          required: ['analysisSummary', 'topStrengths', 'recommendedCareers', 'disclaimer'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'career recommendations');
    const careers = Array.isArray(parsed.recommendedCareers) ? parsed.recommendedCareers.slice(0, 5) : [];
    return {
      analysisSummary: String(parsed.analysisSummary || ''),
      topStrengths: Array.isArray(parsed.topStrengths) ? parsed.topStrengths.slice(0, 6) : [],
      disclaimer:
        String(parsed.disclaimer || '') ||
        'Exploratory guidance only: these matches reflect your current stated interests and preferences, not a definitive aptitude test or guarantee of outcomes.',
      recommendedCareers: careers.map((c: any, idx: number) => ({
        id: `career-${idx + 1}-${Date.now()}`,
        title: String(c.title || 'Career Option'),
        compatibilityScore: Math.min(98, Math.max(60, Number(c.compatibilityScore) || 80)),
        reason: String(c.reason || ''),
        interestCompatibility: String(c.interestCompatibility || ''),
        educationPath: String(c.educationPath || ''),
        requiredSkills: Array.isArray(c.requiredSkills) ? c.requiredSkills.slice(0, 6) : [],
        industries: Array.isArray(c.industries) ? c.industries.slice(0, 4) : [],
        beginnerActions: Array.isArray(c.beginnerActions) ? c.beginnerActions.slice(0, 4) : [],
        alternativePathways: Array.isArray(c.alternativePathways) ? c.alternativePathways.slice(0, 3) : [],
      })),
    };
  });
}

export async function analyseStudentInterests(input: { profile: Record<string, any> }) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analyze this student's interests, academic strengths, and work preferences to identify key exploration themes:
${summarizeProfile(input.profile)}`,
      config: {
        systemInstruction:
          'Synthesize the student profile into practical, encouraging, non-judgmental interest themes and exploration focus areas.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            dominantThemes: { type: Type.ARRAY, items: { type: Type.STRING } },
            workingStyleInsight: { type: Type.STRING },
            recommendedExplorationFocus: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['summary', 'dominantThemes', 'workingStyleInsight', 'recommendedExplorationFocus'],
        },
      },
    });
    return parseJsonSafe(response.text, 'interest analysis');
  });
}

export async function generateCareerRoadmap(input: {
  profile: Record<string, any>;
  targetCareer: string;
  currentSkills?: string[];
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Generate an adaptive, realistic step-by-step career roadmap for the target career "${input.targetCareer}".

STUDENT CONTEXT:
${summarizeProfile(input.profile)}

CURRENT KNOWN SKILLS:
${JSON.stringify(input.currentSkills || [])}

IMPORTANT ADAPTATION RULES:
- If educationLevel is "Class 10 Completed", include foundational stream choices (Science/Commerce/Arts/Vocational), subject foundations, and exploratory projects before advanced college skills.
- If educationLevel is "Intermediate / Class 11-12", explain relevant degree choices and entrance exam considerations without presenting any single route as mandatory.
- If educationLevel is "Engineering Student", "Undergraduate (Non-Engineering)", or "Internship & Placement Prep", focus on core technical/domain skills, practical projects, Git/portfolio, hackathons, internships, and interview readiness.
- Use ONLY verified root/learning domains for resource URLs (developer.mozilla.org, freecodecamp.org, docs.python.org, nptel.ac.in, khanacademy.org, cs50.harvard.edu, roadmap.sh, react.dev, kaggle.com, git-scm.com, swayam.gov.in, geeksforgeeks.org). Never invent specific fake course URLs.`,
      config: {
        systemInstruction:
          'You are CareerOS Roadmap Architect. Return 7 to 9 well-sequenced, practical milestones tailored to the student education stage and target career.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            educationStageNote: { type: Type.STRING },
            alternativePathways: { type: Type.ARRAY, items: { type: Type.STRING } },
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  whyItMatters: { type: Type.STRING },
                  skillsRequired: { type: Type.ARRAY, items: { type: Type.STRING } },
                  estimatedDuration: { type: Type.STRING },
                  targetWeekOffset: { type: Type.INTEGER },
                  learningResources: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        provider: { type: Type.STRING },
                        url: { type: Type.STRING },
                      },
                      required: ['title', 'provider', 'url'],
                    },
                  },
                  practicalTasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'title',
                  'description',
                  'whyItMatters',
                  'skillsRequired',
                  'estimatedDuration',
                  'targetWeekOffset',
                  'learningResources',
                  'practicalTasks',
                ],
              },
            },
          },
          required: ['educationStageNote', 'alternativePathways', 'milestones'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'career roadmap');
    const now = Date.now();
    const milestones = (Array.isArray(parsed.milestones) ? parsed.milestones : []).map((m: any, idx: number) => {
      const weekOffset = Math.max(2, Number(m.targetWeekOffset) || (idx + 1) * 3);
      const targetDate = new Date(now + weekOffset * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      return {
        id: `ms-${idx + 1}-${now}`,
        order: idx + 1,
        title: String(m.title || `Milestone ${idx + 1}`),
        description: String(m.description || ''),
        whyItMatters: String(m.whyItMatters || ''),
        skillsRequired: Array.isArray(m.skillsRequired) ? m.skillsRequired.slice(0, 5) : [],
        estimatedDuration: String(m.estimatedDuration || '2-3 weeks'),
        learningResources: (Array.isArray(m.learningResources) ? m.learningResources.slice(0, 3) : []).map(
          (r: any) => ({
            title: String(r.title || 'Reference Guide'),
            provider: String(r.provider || 'Verified Resource'),
            url: sanitizeVerifiedUrl(r.url),
          })
        ),
        practicalTasks: (Array.isArray(m.practicalTasks) ? m.practicalTasks.slice(0, 4) : []).map(
          (t: string, tIdx: number) => ({
            id: `task-${idx + 1}-${tIdx + 1}-${now}`,
            title: String(t),
            completed: false,
          })
        ),
        targetDate,
        status: idx === 0 ? 'in_progress' : 'upcoming',
      };
    });

    return {
      educationStageNote: String(parsed.educationStageNote || ''),
      alternativePathways: Array.isArray(parsed.alternativePathways) ? parsed.alternativePathways : [],
      milestones,
    };
  });
}

export async function adaptCareerRoadmap(input: {
  profile: Record<string, any>;
  targetCareer: string;
  existingMilestones: Record<string, any>[];
  adaptationReason: string;
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Adapt the student's existing roadmap for "${input.targetCareer}" based on their request/situation: "${input.adaptationReason}".

Keep completed milestones intact, and adjust upcoming milestones realistically.

STUDENT CONTEXT:
${summarizeProfile(input.profile)}

EXISTING MILESTONES:
${JSON.stringify(
  input.existingMilestones.map((m) => ({
    title: m.title,
    status: m.status,
    estimatedDuration: m.estimatedDuration,
  })),
  null,
  2
)}`,
      config: {
        systemInstruction:
          'You are CareerOS Roadmap Adapter. Preserve completed progress and propose adjusted remaining milestones with realistic timelines and verified resource domains.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            adaptationSummary: { type: Type.STRING },
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  whyItMatters: { type: Type.STRING },
                  skillsRequired: { type: Type.ARRAY, items: { type: Type.STRING } },
                  estimatedDuration: { type: Type.STRING },
                  status: { type: Type.STRING },
                  practicalTasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                  learningResources: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        provider: { type: Type.STRING },
                        url: { type: Type.STRING },
                      },
                      required: ['title', 'provider', 'url'],
                    },
                  },
                },
                required: [
                  'title',
                  'description',
                  'whyItMatters',
                  'skillsRequired',
                  'estimatedDuration',
                  'status',
                  'practicalTasks',
                  'learningResources',
                ],
              },
            },
          },
          required: ['adaptationSummary', 'milestones'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'roadmap adaptation');
    const now = Date.now();
    let hasInProgress = false;
    const milestones = (Array.isArray(parsed.milestones) ? parsed.milestones : []).map((m: any, idx: number) => {
      const normalizedStatus = m.status === 'completed' ? 'completed' : !hasInProgress ? 'in_progress' : 'upcoming';
      if (normalizedStatus === 'in_progress') hasInProgress = true;
      const targetDate = new Date(now + (idx + 1) * 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      return {
        id: `ms-adapt-${idx + 1}-${now}`,
        order: idx + 1,
        title: String(m.title || `Milestone ${idx + 1}`),
        description: String(m.description || ''),
        whyItMatters: String(m.whyItMatters || ''),
        skillsRequired: Array.isArray(m.skillsRequired) ? m.skillsRequired.slice(0, 5) : [],
        estimatedDuration: String(m.estimatedDuration || '2 weeks'),
        learningResources: (Array.isArray(m.learningResources) ? m.learningResources.slice(0, 3) : []).map(
          (r: any) => ({
            title: String(r.title || 'Learning Resource'),
            provider: String(r.provider || 'Verified Resource'),
            url: sanitizeVerifiedUrl(r.url),
          })
        ),
        practicalTasks: (Array.isArray(m.practicalTasks) ? m.practicalTasks.slice(0, 4) : []).map(
          (t: string, tIdx: number) => ({
            id: `task-adapt-${idx + 1}-${tIdx + 1}-${now}`,
            title: String(t),
            completed: normalizedStatus === 'completed',
          })
        ),
        targetDate,
        status: normalizedStatus,
      };
    });

    return {
      adaptationSummary: String(parsed.adaptationSummary || ''),
      milestones,
    };
  });
}

export async function generateLearningPlan(input: {
  profile: Record<string, any>;
  targetCareer: string;
  currentSkills: { skillName: string; proficiencyLevel: string }[];
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Build a personalized learning plan for target career "${input.targetCareer}".

STUDENT PROFILE:
${summarizeProfile(input.profile)}

CURRENT SKILLS:
${JSON.stringify(input.currentSkills, null, 2)}

Only reference authentic public platforms (freeCodeCamp, MDN Web Docs, Python Docs, NPTEL, Khan Academy, CS50, roadmap.sh, React Docs, Kaggle Learn, GeeksforGeeks, SWAYAM). Never invent fake course URLs or fake certificates.`,
      config: {
        systemInstruction:
          'Return structured beginner, intermediate, and advanced learning paths, daily actionable tasks, and curated verified resources.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            weeklyStudyFocus: { type: Type.STRING },
            recommendedPaths: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  level: { type: Type.STRING },
                  focusTitle: { type: Type.STRING },
                  skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  description: { type: Type.STRING },
                },
                required: ['level', 'focusTitle', 'skills', 'description'],
              },
            },
            dailyTasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  durationMinutes: { type: Type.INTEGER },
                },
                required: ['title', 'durationMinutes'],
              },
            },
            resources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  url: { type: Type.STRING },
                  level: { type: Type.STRING },
                  skillTag: { type: Type.STRING },
                  type: { type: Type.STRING },
                  estimatedHours: { type: Type.INTEGER },
                },
                required: ['title', 'provider', 'url', 'level', 'skillTag', 'type', 'estimatedHours'],
              },
            },
          },
          required: ['weeklyStudyFocus', 'recommendedPaths', 'dailyTasks', 'resources'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'learning plan');
    const now = Date.now();
    return {
      weeklyStudyFocus: String(parsed.weeklyStudyFocus || ''),
      recommendedPaths: (Array.isArray(parsed.recommendedPaths) ? parsed.recommendedPaths : []).map((p: any) => ({
        level: ['Beginner', 'Intermediate', 'Advanced'].includes(p.level) ? p.level : 'Beginner',
        focusTitle: String(p.focusTitle || ''),
        skills: Array.isArray(p.skills) ? p.skills : [],
        description: String(p.description || ''),
      })),
      dailyTasks: (Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : []).map((t: any, idx: number) => ({
        id: `learn-daily-${idx + 1}-${now}`,
        title: String(t.title || ''),
        durationMinutes: Math.max(15, Math.min(90, Number(t.durationMinutes) || 30)),
        completed: false,
      })),
      resources: (Array.isArray(parsed.resources) ? parsed.resources : []).map((r: any, idx: number) => ({
        id: `res-ai-${idx + 1}-${now}`,
        title: String(r.title || 'Curated Guide'),
        provider: String(r.provider || 'Verified Platform'),
        url: sanitizeVerifiedUrl(r.url),
        level: ['Beginner', 'Intermediate', 'Advanced'].includes(r.level) ? r.level : 'Beginner',
        skillTag: String(r.skillTag || 'Core'),
        type: ['Documentation', 'Course', 'Practice', 'Video'].includes(r.type) ? r.type : 'Course',
        estimatedHours: Math.max(1, Number(r.estimatedHours) || 6),
        completed: false,
        saved: false,
      })),
    };
  });
}

export async function identifySkillGaps(input: {
  profile: Record<string, any>;
  targetCareer: string;
  currentSkills: { skillName: string; proficiencyLevel: string }[];
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Identify the most important skill gaps between the student's current skills and their target career "${input.targetCareer}".

STUDENT PROFILE:
${summarizeProfile(input.profile)}

CURRENT SKILLS:
${JSON.stringify(input.currentSkills, null, 2)}`,
      config: {
        systemInstruction:
          'Identify 4-6 clear, prioritized skill gaps with practical bridge actions tailored to the student education stage.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skillGaps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  nextAction: { type: Type.STRING },
                },
                required: ['skill', 'priority', 'reason', 'nextAction'],
              },
            },
          },
          required: ['skillGaps'],
        },
      },
    });
    const parsed = parseJsonSafe<any>(response.text, 'skill gap analysis');
    return {
      skillGaps: (Array.isArray(parsed.skillGaps) ? parsed.skillGaps : []).map((g: any) => ({
        skill: String(g.skill || ''),
        priority: ['High', 'Medium', 'Foundational'].includes(g.priority) ? g.priority : 'High',
        reason: String(g.reason || ''),
        nextAction: String(g.nextAction || ''),
      })),
    };
  });
}

export async function generateProjectIdeas(input: {
  profile: Record<string, any>;
  targetCareer: string;
  currentSkills: string[];
  difficulty: string;
  availableTime: string;
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Generate 3 practical, portfolio-worthy project ideas for a student pursuing "${input.targetCareer}".

STUDENT CONTEXT:
${summarizeProfile(input.profile)}
CURRENT SKILLS: ${JSON.stringify(input.currentSkills)}
REQUESTED DIFFICULTY: ${input.difficulty}
AVAILABLE TIME: ${input.availableTime}`,
      config: {
        systemInstruction:
          'Generate realistic, educational, real-world student projects with concrete problem statements, build steps, and learning objectives. Never claim automatic GitHub integration.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  projectName: { type: Type.STRING },
                  problemStatement: { type: Type.STRING },
                  description: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  estimatedDuration: { type: Type.STRING },
                  technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                  skillsGained: { type: Type.ARRAY, items: { type: Type.STRING } },
                  learningObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                  tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'projectName',
                  'problemStatement',
                  'description',
                  'difficulty',
                  'estimatedDuration',
                  'technologies',
                  'skillsGained',
                  'learningObjectives',
                  'tasks',
                ],
              },
            },
          },
          required: ['projects'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'project ideas');
    const now = Date.now();
    return {
      projects: (Array.isArray(parsed.projects) ? parsed.projects : []).map((p: any, idx: number) => ({
        id: `proj-ai-${idx + 1}-${now}`,
        projectName: String(p.projectName || `Project ${idx + 1}`),
        problemStatement: String(p.problemStatement || ''),
        description: String(p.description || ''),
        difficulty: ['Beginner', 'Intermediate', 'Advanced'].includes(p.difficulty)
          ? p.difficulty
          : input.difficulty || 'Beginner',
        estimatedDuration: String(p.estimatedDuration || input.availableTime || '2 weeks'),
        technologies: Array.isArray(p.technologies) ? p.technologies.slice(0, 6) : [],
        skillsGained: Array.isArray(p.skillsGained) ? p.skillsGained.slice(0, 5) : [],
        learningObjectives: Array.isArray(p.learningObjectives) ? p.learningObjectives.slice(0, 4) : [],
        tasks: (Array.isArray(p.tasks) ? p.tasks.slice(0, 6) : []).map((t: string, tIdx: number) => ({
          id: `ptask-${idx + 1}-${tIdx + 1}-${now}`,
          title: String(t),
          completed: false,
        })),
        status: 'saved',
        githubUrl: '',
        notes: '',
      })),
    };
  });
}

export async function generateWeeklyActionPlan(input: {
  profile: Record<string, any>;
  targetCareer: string;
  dailyMinutes: number;
  incompleteMilestones: string[];
  activeProjects: string[];
  currentSkills: string[];
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Create a Monday-to-Sunday weekly action plan for "${input.targetCareer}" fitting ${input.dailyMinutes} minutes per day.

STUDENT PROFILE:
${summarizeProfile(input.profile)}
INCOMPLETE MILESTONES: ${JSON.stringify(input.incompleteMilestones)}
ACTIVE PROJECTS: ${JSON.stringify(input.activeProjects)}
CURRENT SKILLS: ${JSON.stringify(input.currentSkills)}`,
      config: {
        systemInstruction:
          'Return 3 concise weekly goals and 7 specific daily tasks (one for each day Monday through Sunday) across Learning, Project, Opportunity, Revision, and Planning categories.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            weeklyGoals: { type: Type.ARRAY, items: { type: Type.STRING } },
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  durationMinutes: { type: Type.INTEGER },
                  whyItMatters: { type: Type.STRING },
                },
                required: ['day', 'title', 'category', 'durationMinutes', 'whyItMatters'],
              },
            },
          },
          required: ['weeklyGoals', 'tasks'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'weekly action plan');
    const now = Date.now();
    const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const validCats = ['Learning', 'Project', 'Opportunity', 'Revision', 'Planning'];
    return {
      weeklyGoals: Array.isArray(parsed.weeklyGoals) ? parsed.weeklyGoals.slice(0, 4) : [],
      tasks: (Array.isArray(parsed.tasks) ? parsed.tasks.slice(0, 7) : []).map((t: any, idx: number) => ({
        id: `wtask-${idx + 1}-${now}`,
        day: validDays.includes(t.day) ? t.day : validDays[idx % 7],
        title: String(t.title || 'Focused Study Session'),
        category: validCats.includes(t.category) ? t.category : 'Learning',
        durationMinutes: Math.max(15, Math.min(180, Number(t.durationMinutes) || input.dailyMinutes)),
        whyItMatters: String(t.whyItMatters || ''),
        status: 'pending',
      })),
    };
  });
}

export async function chatWithCareerMentor(input: {
  message: string;
  history: { role: 'user' | 'assistant'; content: string }[];
  studentSnapshot: Record<string, any>;
}) {
  const ai = getClient();
  return callWithRetry(async () => {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `STUDENT CONTEXT SNAPSHOT:
${JSON.stringify(input.studentSnapshot, null, 2)}

RECENT CONVERSATION:
${JSON.stringify(input.history.slice(-8), null, 2)}

CURRENT STUDENT MESSAGE:
${input.message}`,
      config: {
        systemInstruction: `You are CareerOS Mentor — a practical, context-aware personal AI career mentor for students.
STRICT BEHAVIOUR RULES:
1. Refer directly to the student's actual stored profile, education level, target career, roadmap progress, skills, and active projects shown in the snapshot.
2. Give concrete, achievable steps with time estimates instead of generic motivational fluff.
3. Explain WHY each recommendation matters in relation to their next milestone.
4. Never claim you performed an action (like editing their roadmap or submitting an application) that you did not execute.
5. If the student asks to change their career goal, populate proposedGoalChange so the UI asks for explicit student approval first.
6. Provide 1-3 concrete suggestedTasks whenever helpful so the student can click a button to add them to their plan.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyMarkdown: { type: Type.STRING },
            whyThisMatters: { type: Type.STRING },
            nextMilestoneHint: { type: Type.STRING },
            suggestedTasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  durationMinutes: { type: Type.INTEGER },
                  category: { type: Type.STRING },
                },
                required: ['title', 'description', 'durationMinutes', 'category'],
              },
            },
            proposedGoalChange: {
              type: Type.OBJECT,
              properties: {
                shouldPropose: { type: Type.BOOLEAN },
                newCareer: { type: Type.STRING },
                reason: { type: Type.STRING },
              },
              required: ['shouldPropose', 'newCareer', 'reason'],
            },
          },
          required: ['replyMarkdown', 'whyThisMatters', 'nextMilestoneHint', 'suggestedTasks', 'proposedGoalChange'],
        },
      },
    });

    const parsed = parseJsonSafe<any>(response.text, 'mentor response');
    const validCats = ['Learning', 'Project', 'Opportunity', 'Revision'];
    return {
      replyMarkdown: String(parsed.replyMarkdown || ''),
      whyThisMatters: String(parsed.whyThisMatters || ''),
      nextMilestoneHint: String(parsed.nextMilestoneHint || ''),
      suggestedTasks: (Array.isArray(parsed.suggestedTasks) ? parsed.suggestedTasks.slice(0, 3) : []).map((t: any) => ({
        title: String(t.title || ''),
        description: String(t.description || ''),
        durationMinutes: Math.max(15, Math.min(120, Number(t.durationMinutes) || 30)),
        category: validCats.includes(t.category) ? t.category : 'Learning',
      })),
      proposedGoalChange:
        parsed.proposedGoalChange?.shouldPropose && parsed.proposedGoalChange?.newCareer
          ? {
              newCareer: String(parsed.proposedGoalChange.newCareer),
              reason: String(parsed.proposedGoalChange.reason || ''),
            }
          : null,
    };
  });
}
