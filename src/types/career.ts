export type EducationLevel =
  | 'Class 10 Completed'
  | 'Intermediate / Class 11-12'
  | 'Undergraduate (Non-Engineering)'
  | 'Engineering Student'
  | 'Internship & Placement Prep';

export type WorkStylePreference = 'Independent' | 'Team-oriented' | 'Balanced';
export type LearningStylePreference = 'Practical / Hands-on' | 'Theoretical / Conceptual' | 'Mixed';
export type ThinkingPreference = 'Creative' | 'Analytical' | 'Hybrid';

export interface StudentProfile {
  id: string;
  name: string;
  ageRange: string;
  educationLevel: EducationLevel;
  classOrYear: string;
  location: string;
  preferredLanguage: string;
  stream: string;
  subjects: string[];
  academicInterests: string[];
  strongSubjects: string[];
  improvementAreas: string[];
  interests: string[];
  preferences: {
    workMode: WorkStylePreference;
    learningMode: LearningStylePreference;
    taskMode: ThinkingPreference;
    workEnvironment: string;
    preferredStudyStyle: string;
  };
  aspirations: {
    dreamCareer: string;
    industries: string[];
    careerGoals: string;
  };
  challenges: string[];
  targetCareer: string | null;
  weeklyAvailableHours: number;
  onboardingCompleted: boolean;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentQuestion {
  id: string;
  category: 'Interests' | 'Strengths' | 'Work Style' | 'Problem Solving' | 'Future Outlook';
  prompt: string;
  options: {
    value: string;
    label: string;
    detail: string;
  }[];
}

export interface AssessmentAnswer {
  questionId: string;
  questionPrompt: string;
  selectedValue: string;
  selectedLabel: string;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  compatibilityScore: number;
  reason: string;
  interestCompatibility: string;
  educationPath: string;
  requiredSkills: string[];
  industries: string[];
  beginnerActions: string[];
  alternativePathways: string[];
}

export interface CareerAssessmentResult {
  id: string;
  studentId: string;
  answers: AssessmentAnswer[];
  analysisSummary: string;
  topStrengths: string[];
  recommendedCareers: CareerRecommendation[];
  disclaimer: string;
  completedAt: string;
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  url: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  skillTag: string;
  type: 'Documentation' | 'Course' | 'Practice' | 'Video';
  estimatedHours: number;
  completed: boolean;
  saved: boolean;
  rating?: number;
}

export interface RoadmapMilestone {
  id: string;
  order: number;
  title: string;
  description: string;
  whyItMatters: string;
  skillsRequired: string[];
  estimatedDuration: string;
  learningResources: {
    title: string;
    provider: string;
    url: string;
  }[];
  practicalTasks: {
    id: string;
    title: string;
    completed: boolean;
  }[];
  targetDate: string;
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface CareerRoadmap {
  id: string;
  studentId: string;
  targetCareer: string;
  educationStageNote: string;
  alternativePathways: string[];
  milestones: RoadmapMilestone[];
  updatedAt: string;
}

export interface SkillRecord {
  id: string;
  skillName: string;
  category: 'Core' | 'Technical' | 'Tools' | 'Soft Skills';
  proficiencyLevel: 'Not Started' | 'Beginner' | 'Intermediate' | 'Proficient';
  targetLevel: 'Beginner' | 'Intermediate' | 'Proficient';
  status: 'gap' | 'learning' | 'acquired';
}

export interface LearningPlanData {
  careerGoal: string;
  recommendedPaths: {
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    focusTitle: string;
    skills: string[];
    description: string;
  }[];
  dailyTasks: {
    id: string;
    title: string;
    durationMinutes: number;
    completed: boolean;
  }[];
  weeklyStudyFocus: string;
  skillGapsSummary: {
    skill: string;
    priority: 'High' | 'Medium' | 'Foundational';
    reason: string;
    nextAction: string;
  }[];
  updatedAt: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface StudentProject {
  id: string;
  projectName: string;
  problemStatement: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedDuration: string;
  technologies: string[];
  skillsGained: string[];
  learningObjectives: string[];
  tasks: ProjectTask[];
  status: 'saved' | 'in_progress' | 'completed';
  githubUrl: string;
  notes: string;
}

export type OpportunityCategory =
  | 'Hackathon'
  | 'Coding Competition'
  | 'Internship'
  | 'Scholarship'
  | 'Fellowship'
  | 'Workshop'
  | 'Webinar'
  | 'Live Project';

export interface OpportunityItem {
  id: string;
  name: string;
  description: string;
  organiser: string;
  eligibility: string;
  educationLevels: EducationLevel[];
  requiredSkills: string[];
  location: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  deadline: string;
  officialUrl: string;
  category: OpportunityCategory;
  isSampleDemoData: boolean;
}

export type ApplicationStatus = 'bookmarked' | 'preparing' | 'applied' | 'completed';

export interface OpportunityTracking {
  opportunityId: string;
  status: ApplicationStatus;
  updatedAt: string;
}

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface WeeklyTask {
  id: string;
  day: DayOfWeek;
  title: string;
  category: 'Learning' | 'Project' | 'Opportunity' | 'Revision' | 'Planning';
  durationMinutes: number;
  whyItMatters: string;
  status: 'pending' | 'completed' | 'skipped';
}

export interface WeeklyPlan {
  id: string;
  studentId: string;
  weekStartDate: string;
  weeklyGoals: string[];
  dailyAvailabilityMinutes: number;
  tasks: WeeklyTask[];
  updatedAt: string;
}

export interface MentorSuggestedTask {
  title: string;
  description: string;
  durationMinutes: number;
  category: 'Learning' | 'Project' | 'Opportunity' | 'Revision';
}

export interface MentorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  whyThisMatters?: string;
  nextMilestoneHint?: string;
  suggestedTasks?: MentorSuggestedTask[];
  proposedGoalChange?: {
    newCareer: string;
    reason: string;
  } | null;
  tasksAddedToPlan?: boolean;
  timestamp: string;
}

export interface InterestAnalysisResult {
  summary: string;
  dominantThemes: string[];
  workingStyleInsight: string;
  recommendedExplorationFocus: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export type AppRoute =
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'discover'
  | 'roadmap'
  | 'learning'
  | 'projects'
  | 'opportunities'
  | 'mentor'
  | 'planner'
  | 'progress'
  | 'profile';

export interface CareerOSState {
  profile: StudentProfile | null;
  assessment: CareerAssessmentResult | null;
  interestAnalysis: InterestAnalysisResult | null;
  savedCareerTitles: string[];
  roadmap: CareerRoadmap | null;
  skills: SkillRecord[];
  learningPlan: LearningPlanData | null;
  resources: LearningResource[];
  projects: StudentProject[];
  opportunityTracking: OpportunityTracking[];
  weeklyPlan: WeeklyPlan | null;
  mentorMessages: MentorMessage[];
  notifications: AppNotification[];
  hackathonsParticipated: number;
}
