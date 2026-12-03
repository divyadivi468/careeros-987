import {
  AssessmentAnswer,
  CareerAssessmentResult,
  CareerRoadmap,
  InterestAnalysisResult,
  LearningPlanData,
  LearningResource,
  MentorSuggestedTask,
  RoadmapMilestone,
  SkillRecord,
  StudentProfile,
  StudentProject,
  WeeklyPlan,
} from '../types/career';

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const text = await response.text();
  let parsed: any = {};
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    throw new Error('Server returned an unreadable response. Please retry.');
  }

  if (!response.ok) {
    throw new Error(parsed?.error || `Request failed with status ${response.status}`);
  }
  return parsed as T;
}

export async function fetchAiHealth(): Promise<{ ok: boolean; aiConfigured: boolean }> {
  const response = await fetch('/api/health');
  if (!response.ok) {
    return { ok: false, aiConfigured: false };
  }
  return response.json();
}

export async function apiGenerateCareerRecommendations(
  profile: StudentProfile,
  answers: AssessmentAnswer[]
): Promise<Omit<CareerAssessmentResult, 'id' | 'studentId' | 'answers' | 'completedAt'>> {
  return postJson('/api/ai/career-recommendations', { profile, answers });
}

export async function apiAnalyseStudentInterests(profile: StudentProfile): Promise<InterestAnalysisResult> {
  return postJson('/api/ai/analyse-interests', { profile });
}

export async function apiGenerateCareerRoadmap(
  profile: StudentProfile,
  targetCareer: string,
  currentSkills: string[]
): Promise<{
  educationStageNote: string;
  alternativePathways: string[];
  milestones: RoadmapMilestone[];
}> {
  return postJson('/api/ai/career-roadmap', { profile, targetCareer, currentSkills });
}

export async function apiAdaptCareerRoadmap(
  profile: StudentProfile,
  targetCareer: string,
  existingMilestones: RoadmapMilestone[],
  adaptationReason: string
): Promise<{ adaptationSummary: string; milestones: RoadmapMilestone[] }> {
  return postJson('/api/ai/adapt-roadmap', {
    profile,
    targetCareer,
    existingMilestones,
    adaptationReason,
  });
}

export async function apiGenerateLearningPlan(
  profile: StudentProfile,
  targetCareer: string,
  currentSkills: SkillRecord[]
): Promise<{
  weeklyStudyFocus: string;
  recommendedPaths: LearningPlanData['recommendedPaths'];
  dailyTasks: LearningPlanData['dailyTasks'];
  resources: LearningResource[];
}> {
  return postJson('/api/ai/learning-plan', {
    profile,
    targetCareer,
    currentSkills: currentSkills.map((s) => ({
      skillName: s.skillName,
      proficiencyLevel: s.proficiencyLevel,
    })),
  });
}

export async function apiIdentifySkillGaps(
  profile: StudentProfile,
  targetCareer: string,
  currentSkills: SkillRecord[]
): Promise<{ skillGaps: LearningPlanData['skillGapsSummary'] }> {
  return postJson('/api/ai/skill-gaps', {
    profile,
    targetCareer,
    currentSkills: currentSkills.map((s) => ({
      skillName: s.skillName,
      proficiencyLevel: s.proficiencyLevel,
    })),
  });
}

export async function apiGenerateProjectIdeas(
  profile: StudentProfile,
  targetCareer: string,
  currentSkills: string[],
  difficulty: string,
  availableTime: string
): Promise<{ projects: StudentProject[] }> {
  return postJson('/api/ai/project-ideas', {
    profile,
    targetCareer,
    currentSkills,
    difficulty,
    availableTime,
  });
}

export async function apiGenerateWeeklyActionPlan(
  profile: StudentProfile,
  targetCareer: string,
  dailyMinutes: number,
  roadmap: CareerRoadmap | null,
  projects: StudentProject[],
  skills: SkillRecord[]
): Promise<{ weeklyGoals: WeeklyPlan['weeklyGoals']; tasks: WeeklyPlan['tasks'] }> {
  return postJson('/api/ai/weekly-plan', {
    profile,
    targetCareer,
    dailyMinutes,
    incompleteMilestones:
      roadmap?.milestones.filter((m) => m.status !== 'completed').map((m) => m.title) || [],
    activeProjects: projects.filter((p) => p.status !== 'completed').map((p) => p.projectName),
    currentSkills: skills.filter((s) => s.status !== 'gap').map((s) => s.skillName),
  });
}

export async function apiChatWithCareerMentor(
  message: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  studentSnapshot: Record<string, unknown>
): Promise<{
  replyMarkdown: string;
  whyThisMatters: string;
  nextMilestoneHint: string;
  suggestedTasks: MentorSuggestedTask[];
  proposedGoalChange: { newCareer: string; reason: string } | null;
}> {
  return postJson('/api/ai/mentor-chat', {
    message,
    history,
    studentSnapshot,
  });
}
