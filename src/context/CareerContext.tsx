import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createDemoRahulState } from '../data/demoStudent';
import {
  ApplicationStatus,
  AppRoute,
  CareerAssessmentResult,
  CareerOSState,
  CareerRoadmap,
  DayOfWeek,
  InterestAnalysisResult,
  LearningPlanData,
  LearningResource,
  MentorMessage,
  MentorSuggestedTask,
  RoadmapMilestone,
  SkillRecord,
  StudentProfile,
  StudentProject,
  WeeklyPlan,
  WeeklyTask,
} from '../types/career';

const STUDENT_STORAGE_KEY = 'careeros_student_state_v1';
const DEMO_STORAGE_KEY = 'careeros_demo_state_v1';
const MODE_STORAGE_KEY = 'careeros_active_mode_v1';
const ROUTE_STORAGE_KEY = 'careeros_active_route_v1';

const EMPTY_STATE: CareerOSState = {
  profile: null,
  assessment: null,
  interestAnalysis: null,
  savedCareerTitles: [],
  roadmap: null,
  skills: [],
  learningPlan: null,
  resources: [],
  projects: [],
  opportunityTracking: [],
  weeklyPlan: null,
  mentorMessages: [],
  notifications: [],
  hackathonsParticipated: 0,
};

export interface ReadinessBreakdown {
  overallScore: number;
  components: {
    label: string;
    points: number;
    maxPoints: number;
    detail: string;
  }[];
}

interface CareerContextValue {
  state: CareerOSState;
  route: AppRoute;
  isDemoMode: boolean;
  navigate: (next: AppRoute) => void;
  activateDemoMode: () => void;
  exitDemoMode: () => void;
  completeOnboarding: (profile: StudentProfile) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  saveAssessment: (assessment: CareerAssessmentResult) => void;
  setInterestAnalysis: (analysis: InterestAnalysisResult) => void;
  selectTargetCareer: (careerTitle: string) => void;
  toggleSavedCareer: (careerTitle: string) => void;
  setRoadmap: (roadmap: CareerRoadmap) => void;
  toggleMilestoneTask: (milestoneId: string, taskId: string) => void;
  setMilestoneStatus: (milestoneId: string, status: RoadmapMilestone['status']) => void;
  applyAdaptedRoadmap: (milestones: RoadmapMilestone[], summaryNote?: string) => void;
  updateSkillStatus: (skillId: string, status: SkillRecord['status'], proficiency?: SkillRecord['proficiencyLevel']) => void;
  addCustomSkill: (skillName: string, category: SkillRecord['category'], proficiency: SkillRecord['proficiencyLevel']) => void;
  setLearningPlan: (plan: LearningPlanData, newResources?: LearningResource[]) => void;
  toggleDailyLearningTask: (taskId: string) => void;
  toggleSaveResource: (resourceId: string) => void;
  toggleCompleteResource: (resourceId: string) => void;
  rateResource: (resourceId: string, rating: number) => void;
  addProjects: (newProjects: StudentProject[]) => void;
  updateProjectStatus: (projectId: string, status: StudentProject['status']) => void;
  toggleProjectTask: (projectId: string, taskId: string) => void;
  updateProjectDetails: (projectId: string, patch: { githubUrl?: string; notes?: string }) => void;
  toggleOpportunityBookmark: (opportunityId: string) => void;
  setOpportunityStatus: (opportunityId: string, status: ApplicationStatus | null) => void;
  setWeeklyPlan: (plan: WeeklyPlan) => void;
  updateWeeklyTaskStatus: (taskId: string, status: WeeklyTask['status']) => void;
  rescheduleWeeklyTask: (taskId: string, newDay: DayOfWeek) => void;
  addMentorMessage: (msg: MentorMessage) => void;
  addMentorTasksToPlan: (messageId: string, tasks: MentorSuggestedTask[]) => void;
  clearMentorHistory: () => void;
  markAllNotificationsRead: () => void;
  setHackathonsParticipated: (count: number) => void;
  deleteAllStudentData: () => void;
  readiness: ReadinessBreakdown;
}

const CareerContext = createContext<CareerContextValue | undefined>(undefined);

function loadStoredState(key: string): CareerOSState | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return { ...EMPTY_STATE, ...parsed };
  } catch {
    return null;
  }
}

function getDefaultRoute(state: CareerOSState): AppRoute {
  if (!state.profile || !state.profile.onboardingCompleted) return 'landing';
  return 'dashboard';
}

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(MODE_STORAGE_KEY) === 'demo';
    } catch {
      return false;
    }
  });

  const [state, setState] = useState<CareerOSState>(() => {
    if (typeof window === 'undefined') return EMPTY_STATE;
    const mode = localStorage.getItem(MODE_STORAGE_KEY);
    if (mode === 'demo') {
      return loadStoredState(DEMO_STORAGE_KEY) || createDemoRahulState();
    }
    return loadStoredState(STUDENT_STORAGE_KEY) || EMPTY_STATE;
  });

  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return 'landing';
    const savedRoute = localStorage.getItem(ROUTE_STORAGE_KEY) as AppRoute | null;
    const validRoutes: AppRoute[] = [
      'landing',
      'onboarding',
      'dashboard',
      'discover',
      'roadmap',
      'learning',
      'projects',
      'opportunities',
      'mentor',
      'planner',
      'progress',
      'profile',
    ];
    if (savedRoute && validRoutes.includes(savedRoute)) {
      if (savedRoute !== 'landing' && savedRoute !== 'onboarding' && !state.profile?.onboardingCompleted) {
        return 'landing';
      }
      return savedRoute;
    }
    return getDefaultRoute(state);
  });

  // Persist active state cleanly isolated between real student storage and demo storage
  useEffect(() => {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, isDemoMode ? 'demo' : 'student');
      localStorage.setItem(isDemoMode ? DEMO_STORAGE_KEY : STUDENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state, isDemoMode]);

  useEffect(() => {
    try {
      localStorage.setItem(ROUTE_STORAGE_KEY, route);
    } catch {
      // Ignore
    }
  }, [route]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activateDemoMode = useCallback(() => {
    const existingDemo = loadStoredState(DEMO_STORAGE_KEY);
    const demoState = existingDemo?.profile ? existingDemo : createDemoRahulState();
    setIsDemoMode(true);
    setState(demoState);
    setRoute('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const exitDemoMode = useCallback(() => {
    const studentState = loadStoredState(STUDENT_STORAGE_KEY) || EMPTY_STATE;
    setIsDemoMode(false);
    setState(studentState);
    setRoute(studentState.profile?.onboardingCompleted ? 'dashboard' : 'landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const completeOnboarding = useCallback((profile: StudentProfile) => {
    setIsDemoMode(false);
    const prevStudent = loadStoredState(STUDENT_STORAGE_KEY) || EMPTY_STATE;
    const initialSkills: SkillRecord[] = profile.strongSubjects.slice(0, 4).map((subj, idx) => ({
      id: `init-sk-${idx}-${Date.now()}`,
      skillName: subj,
      category: 'Core',
      proficiencyLevel: 'Beginner',
      targetLevel: 'Intermediate',
      status: 'acquired',
    }));

    const nextState: CareerOSState = {
      ...prevStudent,
      profile: { ...profile, onboardingCompleted: true, isDemo: false },
      skills: prevStudent.skills.length > 0 ? prevStudent.skills : initialSkills,
      notifications: [
        {
          id: `notif-onboard-${Date.now()}`,
          title: 'Profile Created',
          message: `Welcome, ${profile.name}. Complete your Career Discovery assessment to receive personalized AI career paths.`,
          createdAt: new Date().toISOString(),
          read: false,
        },
        ...prevStudent.notifications,
      ],
    };
    setState(nextState);
    setRoute(profile.targetCareer ? 'dashboard' : 'discover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateProfile = useCallback((patch: Partial<StudentProfile>) => {
    setState((prev) => {
      if (!prev.profile) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...patch,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const saveAssessment = useCallback((assessment: CareerAssessmentResult) => {
    setState((prev) => ({
      ...prev,
      assessment,
      notifications: [
        {
          id: `notif-assess-${Date.now()}`,
          title: 'Career Discovery Complete',
          message: `Generated ${assessment.recommendedCareers.length} exploratory career paths based on your profile and answers.`,
          createdAt: new Date().toISOString(),
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const setInterestAnalysis = useCallback((interestAnalysis: InterestAnalysisResult) => {
    setState((prev) => ({ ...prev, interestAnalysis }));
  }, []);

  const selectTargetCareer = useCallback((careerTitle: string) => {
    setState((prev) => {
      if (!prev.profile) return prev;
      const saved = prev.savedCareerTitles.includes(careerTitle)
        ? prev.savedCareerTitles
        : [careerTitle, ...prev.savedCareerTitles];
      return {
        ...prev,
        profile: {
          ...prev.profile,
          targetCareer: careerTitle,
          updatedAt: new Date().toISOString(),
        },
        savedCareerTitles: saved,
        notifications: [
          {
            id: `notif-goal-${Date.now()}`,
            title: 'Target Career Updated',
            message: `Your active target career is now ${careerTitle}.`,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const toggleSavedCareer = useCallback((careerTitle: string) => {
    setState((prev) => {
      const exists = prev.savedCareerTitles.includes(careerTitle);
      return {
        ...prev,
        savedCareerTitles: exists
          ? prev.savedCareerTitles.filter((t) => t !== careerTitle)
          : [...prev.savedCareerTitles, careerTitle],
      };
    });
  }, []);

  const setRoadmap = useCallback((roadmap: CareerRoadmap) => {
    setState((prev) => {
      // Seed missing skills from roadmap milestones
      const existingNames = new Set(prev.skills.map((s) => s.skillName.toLowerCase()));
      const newSkills: SkillRecord[] = [];
      roadmap.milestones.forEach((m) => {
        m.skillsRequired.forEach((sk) => {
          if (!existingNames.has(sk.toLowerCase())) {
            existingNames.add(sk.toLowerCase());
            newSkills.push({
              id: `sk-rm-${newSkills.length}-${Date.now()}`,
              skillName: sk,
              category: 'Technical',
              proficiencyLevel: 'Not Started',
              targetLevel: 'Intermediate',
              status: 'gap',
            });
          }
        });
      });

      return {
        ...prev,
        roadmap,
        skills: [...prev.skills, ...newSkills.slice(0, 10)],
        notifications: [
          {
            id: `notif-rm-${Date.now()}`,
            title: 'Career Roadmap Ready',
            message: `${roadmap.milestones.length} adaptive milestones created for ${roadmap.targetCareer}.`,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const toggleMilestoneTask = useCallback((milestoneId: string, taskId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      const milestones = prev.roadmap.milestones.map((ms) => {
        if (ms.id !== milestoneId) return ms;
        const practicalTasks = ms.practicalTasks.map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        const allDone = practicalTasks.length > 0 && practicalTasks.every((t) => t.completed);
        const anyDone = practicalTasks.some((t) => t.completed);
        return {
          ...ms,
          practicalTasks,
          status: allDone ? ('completed' as const) : anyDone ? ('in_progress' as const) : ms.status,
        };
      });
      return {
        ...prev,
        roadmap: { ...prev.roadmap, milestones, updatedAt: new Date().toISOString() },
      };
    });
  }, []);

  const setMilestoneStatus = useCallback((milestoneId: string, status: RoadmapMilestone['status']) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      const milestones = prev.roadmap.milestones.map((ms) => {
        if (ms.id !== milestoneId) return ms;
        return {
          ...ms,
          status,
          practicalTasks:
            status === 'completed'
              ? ms.practicalTasks.map((t) => ({ ...t, completed: true }))
              : ms.practicalTasks,
        };
      });
      return {
        ...prev,
        roadmap: { ...prev.roadmap, milestones, updatedAt: new Date().toISOString() },
      };
    });
  }, []);

  const applyAdaptedRoadmap = useCallback((milestones: RoadmapMilestone[], summaryNote?: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          milestones,
          educationStageNote: summaryNote || prev.roadmap.educationStageNote,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const updateSkillStatus = useCallback(
    (skillId: string, status: SkillRecord['status'], proficiency?: SkillRecord['proficiencyLevel']) => {
      setState((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id === skillId
            ? {
                ...s,
                status,
                proficiencyLevel:
                  proficiency ||
                  (status === 'acquired' ? 'Intermediate' : status === 'learning' ? 'Beginner' : 'Not Started'),
              }
            : s
        ),
      }));
    },
    []
  );

  const addCustomSkill = useCallback(
    (skillName: string, category: SkillRecord['category'], proficiency: SkillRecord['proficiencyLevel']) => {
      const trimmed = skillName.trim();
      if (!trimmed) return;
      setState((prev) => {
        if (prev.skills.some((s) => s.skillName.toLowerCase() === trimmed.toLowerCase())) return prev;
        const status: SkillRecord['status'] =
          proficiency === 'Not Started' ? 'gap' : proficiency === 'Beginner' ? 'learning' : 'acquired';
        return {
          ...prev,
          skills: [
            {
              id: `sk-custom-${Date.now()}`,
              skillName: trimmed,
              category,
              proficiencyLevel: proficiency,
              targetLevel: 'Intermediate',
              status,
            },
            ...prev.skills,
          ],
        };
      });
    },
    []
  );

  const setLearningPlan = useCallback((learningPlan: LearningPlanData, newResources?: LearningResource[]) => {
    setState((prev) => {
      const existingUrls = new Set(prev.resources.map((r) => r.url));
      const mergedResources = newResources
        ? [...newResources.filter((r) => !existingUrls.has(r.url)), ...prev.resources]
        : prev.resources;
      return {
        ...prev,
        learningPlan,
        resources: mergedResources,
      };
    });
  }, []);

  const toggleDailyLearningTask = useCallback((taskId: string) => {
    setState((prev) => {
      if (!prev.learningPlan) return prev;
      return {
        ...prev,
        learningPlan: {
          ...prev.learningPlan,
          dailyTasks: prev.learningPlan.dailyTasks.map((t) =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
          ),
        },
      };
    });
  }, []);

  const toggleSaveResource = useCallback((resourceId: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) => (r.id === resourceId ? { ...r, saved: !r.saved } : r)),
    }));
  }, []);

  const toggleCompleteResource = useCallback((resourceId: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) => (r.id === resourceId ? { ...r, completed: !r.completed } : r)),
    }));
  }, []);

  const rateResource = useCallback((resourceId: string, rating: number) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) => (r.id === resourceId ? { ...r, rating } : r)),
    }));
  }, []);

  const addProjects = useCallback((newProjects: StudentProject[]) => {
    setState((prev) => {
      const existingNames = new Set(prev.projects.map((p) => p.projectName.toLowerCase()));
      const filtered = newProjects.filter((p) => !existingNames.has(p.projectName.toLowerCase()));
      return {
        ...prev,
        projects: [...filtered, ...prev.projects],
      };
    });
  }, []);

  const updateProjectStatus = useCallback((projectId: string, status: StudentProject['status']) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, status } : p)),
    }));
  }, []);

  const toggleProjectTask = useCallback((projectId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const tasks = p.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t));
        const allDone = tasks.length > 0 && tasks.every((t) => t.completed);
        const anyDone = tasks.some((t) => t.completed);
        return {
          ...p,
          tasks,
          status: allDone ? 'completed' : anyDone && p.status === 'saved' ? 'in_progress' : p.status,
        };
      }),
    }));
  }, []);

  const updateProjectDetails = useCallback(
    (projectId: string, patch: { githubUrl?: string; notes?: string }) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === projectId ? { ...p, ...patch } : p)),
      }));
    },
    []
  );

  const toggleOpportunityBookmark = useCallback((opportunityId: string) => {
    setState((prev) => {
      const exists = prev.opportunityTracking.find((o) => o.opportunityId === opportunityId);
      if (exists) {
        return {
          ...prev,
          opportunityTracking: prev.opportunityTracking.filter((o) => o.opportunityId !== opportunityId),
        };
      }
      return {
        ...prev,
        opportunityTracking: [
          ...prev.opportunityTracking,
          { opportunityId, status: 'bookmarked', updatedAt: new Date().toISOString() },
        ],
      };
    });
  }, []);

  const setOpportunityStatus = useCallback((opportunityId: string, status: ApplicationStatus | null) => {
    setState((prev) => {
      if (status === null) {
        return {
          ...prev,
          opportunityTracking: prev.opportunityTracking.filter((o) => o.opportunityId !== opportunityId),
        };
      }
      const exists = prev.opportunityTracking.some((o) => o.opportunityId === opportunityId);
      return {
        ...prev,
        opportunityTracking: exists
          ? prev.opportunityTracking.map((o) =>
              o.opportunityId === opportunityId ? { ...o, status, updatedAt: new Date().toISOString() } : o
            )
          : [
              ...prev.opportunityTracking,
              { opportunityId, status, updatedAt: new Date().toISOString() },
            ],
      };
    });
  }, []);

  const setWeeklyPlan = useCallback((weeklyPlan: WeeklyPlan) => {
    setState((prev) => ({ ...prev, weeklyPlan }));
  }, []);

  const updateWeeklyTaskStatus = useCallback((taskId: string, status: WeeklyTask['status']) => {
    setState((prev) => {
      if (!prev.weeklyPlan) return prev;
      return {
        ...prev,
        weeklyPlan: {
          ...prev.weeklyPlan,
          tasks: prev.weeklyPlan.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const rescheduleWeeklyTask = useCallback((taskId: string, newDay: DayOfWeek) => {
    setState((prev) => {
      if (!prev.weeklyPlan) return prev;
      return {
        ...prev,
        weeklyPlan: {
          ...prev.weeklyPlan,
          tasks: prev.weeklyPlan.tasks.map((t) => (t.id === taskId ? { ...t, day: newDay } : t)),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const addMentorMessage = useCallback((msg: MentorMessage) => {
    setState((prev) => ({
      ...prev,
      mentorMessages: [...prev.mentorMessages, msg],
    }));
  }, []);

  const addMentorTasksToPlan = useCallback((messageId: string, tasks: MentorSuggestedTask[]) => {
    setState((prev) => {
      const days: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const newWeeklyTasks: WeeklyTask[] = tasks.map((t, idx) => ({
        id: `mentor-task-${Date.now()}-${idx}`,
        day: days[(new Date().getDay() + idx) % 7],
        title: t.title,
        category: t.category,
        durationMinutes: t.durationMinutes,
        whyItMatters: t.description,
        status: 'pending',
      }));

      const existingPlan: WeeklyPlan = prev.weeklyPlan || {
        id: `wp-${Date.now()}`,
        studentId: prev.profile?.id || 'student',
        weekStartDate: new Date().toISOString().split('T')[0],
        weeklyGoals: ['Execute mentor-recommended study tasks'],
        dailyAvailabilityMinutes: 45,
        tasks: [],
        updatedAt: new Date().toISOString(),
      };

      return {
        ...prev,
        weeklyPlan: {
          ...existingPlan,
          tasks: [...existingPlan.tasks, ...newWeeklyTasks],
          updatedAt: new Date().toISOString(),
        },
        mentorMessages: prev.mentorMessages.map((m) =>
          m.id === messageId ? { ...m, tasksAddedToPlan: true } : m
        ),
        notifications: [
          {
            id: `notif-mtask-${Date.now()}`,
            title: 'Mentor Tasks Added',
            message: `${tasks.length} mentor-recommended task(s) added to your Weekly Planner.`,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const clearMentorHistory = useCallback(() => {
    setState((prev) => ({ ...prev, mentorMessages: [] }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const setHackathonsParticipated = useCallback((count: number) => {
    setState((prev) => ({ ...prev, hackathonsParticipated: Math.max(0, count) }));
  }, []);

  const deleteAllStudentData = useCallback(() => {
    try {
      if (isDemoMode) {
        localStorage.removeItem(DEMO_STORAGE_KEY);
        localStorage.setItem(MODE_STORAGE_KEY, 'student');
      } else {
        localStorage.removeItem(STUDENT_STORAGE_KEY);
      }
      localStorage.removeItem(ROUTE_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setIsDemoMode(false);
    setState(EMPTY_STATE);
    setRoute('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isDemoMode]);

  const readiness: ReadinessBreakdown = useMemo(() => {
    const onboardingPts = state.profile?.onboardingCompleted ? 10 : 0;
    const assessmentPts = state.assessment && state.assessment.recommendedCareers.length > 0 ? 15 : 0;

    const totalMilestones = state.roadmap?.milestones.length || 0;
    const completedMilestones = state.roadmap?.milestones.filter((m) => m.status === 'completed').length || 0;
    const inProgressMilestones = state.roadmap?.milestones.filter((m) => m.status === 'in_progress').length || 0;
    const roadmapPts =
      totalMilestones > 0
        ? Math.round(((completedMilestones + inProgressMilestones * 0.4) / totalMilestones) * 25)
        : 0;

    const acquiredSkills = state.skills.filter((s) => s.status === 'acquired').length;
    const learningSkills = state.skills.filter((s) => s.status === 'learning').length;
    const skillPts = Math.min(20, acquiredSkills * 4 + learningSkills * 2);

    const completedProjects = state.projects.filter((p) => p.status === 'completed').length;
    const activeProjects = state.projects.filter((p) => p.status === 'in_progress').length;
    const projectPts = Math.min(15, completedProjects * 7 + activeProjects * 4);

    const weeklyTasks = state.weeklyPlan?.tasks || [];
    const doneWeekly = weeklyTasks.filter((t) => t.status === 'completed').length;
    const weeklyPts = weeklyTasks.length > 0 ? Math.round((doneWeekly / weeklyTasks.length) * 15) : 0;

    const overallScore = Math.min(
      100,
      onboardingPts + assessmentPts + roadmapPts + skillPts + projectPts + weeklyPts
    );

    return {
      overallScore,
      components: [
        {
          label: 'Profile & Career Discovery',
          points: onboardingPts + assessmentPts,
          maxPoints: 25,
          detail: state.assessment ? 'Onboarding + 14-question discovery finished' : 'Complete assessment to earn full 25 pts',
        },
        {
          label: 'Roadmap Milestone Progress',
          points: roadmapPts,
          maxPoints: 25,
          detail:
            totalMilestones > 0
              ? `${completedMilestones}/${totalMilestones} milestones completed`
              : 'Select a target career to generate your roadmap',
        },
        {
          label: 'Verified & Learning Skills',
          points: skillPts,
          maxPoints: 20,
          detail: `${acquiredSkills} acquired · ${learningSkills} actively learning`,
        },
        {
          label: 'Practical Portfolio Projects',
          points: projectPts,
          maxPoints: 15,
          detail: `${completedProjects} completed · ${activeProjects} in progress`,
        },
        {
          label: 'Weekly Execution Consistency',
          points: weeklyPts,
          maxPoints: 15,
          detail: weeklyTasks.length > 0 ? `${doneWeekly}/${weeklyTasks.length} weekly tasks done` : 'Generate a weekly plan to track execution',
        },
      ],
    };
  }, [state]);

  const value: CareerContextValue = {
    state,
    route,
    isDemoMode,
    navigate,
    activateDemoMode,
    exitDemoMode,
    completeOnboarding,
    updateProfile,
    saveAssessment,
    setInterestAnalysis,
    selectTargetCareer,
    toggleSavedCareer,
    setRoadmap,
    toggleMilestoneTask,
    setMilestoneStatus,
    applyAdaptedRoadmap,
    updateSkillStatus,
    addCustomSkill,
    setLearningPlan,
    toggleDailyLearningTask,
    toggleSaveResource,
    toggleCompleteResource,
    rateResource,
    addProjects,
    updateProjectStatus,
    toggleProjectTask,
    updateProjectDetails,
    toggleOpportunityBookmark,
    setOpportunityStatus,
    setWeeklyPlan,
    updateWeeklyTaskStatus,
    rescheduleWeeklyTask,
    addMentorMessage,
    addMentorTasksToPlan,
    clearMentorHistory,
    markAllNotificationsRead,
    setHackathonsParticipated,
    deleteAllStudentData,
    readiness,
  };

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
};

export function useCareer(): CareerContextValue {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error('useCareer must be used inside CareerProvider');
  return ctx;
}
