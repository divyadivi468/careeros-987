import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import {
  EducationLevel,
  LearningStylePreference,
  StudentProfile,
  ThinkingPreference,
  WorkStylePreference,
} from '../types/career';

const EDUCATION_LEVELS: EducationLevel[] = [
  'Class 10 Completed',
  'Intermediate / Class 11-12',
  'Undergraduate (Non-Engineering)',
  'Engineering Student',
  'Internship & Placement Prep',
];

const INTEREST_OPTIONS = [
  'Technology',
  'Business',
  'Design',
  'Science',
  'Healthcare',
  'Finance',
  'Engineering',
  'Creativity',
  'Communication',
  'Research',
];

const CHALLENGE_OPTIONS = [
  'Confused about career selection',
  "Don't know which skills to learn",
  'Lack of practical experience',
  'Need project guidance',
  'Need internship guidance',
  'Need placement preparation',
];

export const OnboardingPage: React.FC = () => {
  const { completeOnboarding, navigate } = useCareer();
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');

  // Step 1
  const [name, setName] = useState('');
  const [ageRange, setAgeRange] = useState('18–20');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('Engineering Student');
  const [classOrYear, setClassOrYear] = useState('1st Year');
  const [location, setLocation] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('English');

  // Step 2
  const [stream, setStream] = useState('');
  const [subjectsText, setSubjectsText] = useState('');
  const [academicInterestsText, setAcademicInterestsText] = useState('');
  const [strongSubjectsText, setStrongSubjectsText] = useState('');
  const [improvementAreasText, setImprovementAreasText] = useState('');

  // Step 3
  const [interests, setInterests] = useState<string[]>(['Technology']);

  // Step 4
  const [workMode, setWorkMode] = useState<WorkStylePreference>('Balanced');
  const [learningMode, setLearningMode] = useState<LearningStylePreference>('Practical / Hands-on');
  const [taskMode, setTaskMode] = useState<ThinkingPreference>('Hybrid');
  const [workEnvironment, setWorkEnvironment] = useState('Collaborative product or research team');

  // Step 5
  const [dreamCareer, setDreamCareer] = useState('');
  const [industriesText, setIndustriesText] = useState('');
  const [careerGoals, setCareerGoals] = useState('');
  const [preferredStudyStyle, setPreferredStudyStyle] = useState('Daily 30–45 min hands-on sprints');
  const [weeklyAvailableHours, setWeeklyAvailableHours] = useState(8);

  // Step 6
  const [challenges, setChallenges] = useState<string[]>(["Don't know which skills to learn"]);

  const toggleItem = (list: string[], setter: (next: string[]) => void, value: string) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const splitCommaList = (val: string) =>
    val
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleNext = () => {
    setError('');
    if (step === 1 && !name.trim()) {
      setError('Please enter your name to personalize your workspace.');
      return;
    }
    if (step === 3 && interests.length === 0) {
      setError('Select at least one interest area so CareerOS can tailor suggestions.');
      return;
    }
    if (step < 6) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const now = new Date().toISOString();
      const profile: StudentProfile = {
        id: `student-${Date.now()}`,
        name: name.trim(),
        ageRange,
        educationLevel,
        classOrYear: classOrYear.trim() || 'Current Stage',
        location: location.trim() || 'India',
        preferredLanguage,
        stream: stream.trim() || 'General',
        subjects: splitCommaList(subjectsText),
        academicInterests: splitCommaList(academicInterestsText),
        strongSubjects: splitCommaList(strongSubjectsText),
        improvementAreas: splitCommaList(improvementAreasText),
        interests,
        preferences: {
          workMode,
          learningMode,
          taskMode,
          workEnvironment: workEnvironment.trim() || 'Flexible team setting',
          preferredStudyStyle,
        },
        aspirations: {
          dreamCareer: dreamCareer.trim(),
          industries: splitCommaList(industriesText),
          careerGoals:
            careerGoals.trim() || 'Discover a fitting career direction and build practical skills.',
        },
        challenges,
        targetCareer: dreamCareer.trim() || null,
        weeklyAvailableHours,
        onboardingCompleted: true,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      };
      completeOnboarding(profile);
    }
  };

  const stepTitles = [
    'Basic Information',
    'Academic Background',
    'Core Interests',
    'Work & Learning Style',
    'Career Aspirations',
    'Current Challenges',
  ];

  return (
    <div className="min-h-screen bg-[#090B18] text-[#F8FAFC] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('landing')}
            className="text-sm text-[#94A3B8] hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <span className="font-mono tabular-nums text-xs text-[#94A3B8]">
            Step {step} of 6 · {stepTitles[step - 1]}
          </span>
        </div>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-6 gap-2">
          {stepTitles.map((title, idx) => (
            <div
              key={title}
              className={`h-1.5 rounded-full transition-colors ${
                idx + 1 <= step ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <div className="rounded-2xl bg-[#101329] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-display font-bold text-white">{stepTitles[step - 1]}</h1>
            <p className="text-sm text-[#94A3B8]">
              Your responses calibrate CareerOS recommendations, roadmaps, and AI Mentor context.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-200">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 sm:col-span-2">
                <span className="text-xs font-medium text-[#CBD5E1]">Full Name *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Age Range</span>
                <select
                  value={ageRange}
                  onChange={(e) => setAgeRange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                >
                  <option value="14–16">14–16</option>
                  <option value="16–18">16–18</option>
                  <option value="18–20">18–20</option>
                  <option value="20–23">20–23</option>
                  <option value="23+">23+</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Current Education Level</span>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Class or College Year</span>
                <input
                  type="text"
                  value={classOrYear}
                  onChange={(e) => setClassOrYear(e.target.value)}
                  placeholder="e.g., Class 10, Class 12 MPC, 2nd Year B.Tech"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">City / Location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Hyderabad, India"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <label className="space-y-1.5 sm:col-span-2">
                <span className="text-xs font-medium text-[#CBD5E1]">Preferred Language</span>
                <input
                  type="text"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  placeholder="English"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Current Stream or Major</span>
                <input
                  type="text"
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  placeholder="e.g., Science (MPC), Commerce, Computer Science, General"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Current Subjects (comma-separated)</span>
                <input
                  type="text"
                  value={subjectsText}
                  onChange={(e) => setSubjectsText(e.target.value)}
                  placeholder="e.g., Mathematics, Physics, Computer Science, Economics"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Academic Interests</span>
                <input
                  type="text"
                  value={academicInterestsText}
                  onChange={(e) => setAcademicInterestsText(e.target.value)}
                  placeholder="e.g., Coding, Behavioral Economics, Biotechnology"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">Strong Subjects</span>
                  <input
                    type="text"
                    value={strongSubjectsText}
                    onChange={(e) => setStrongSubjectsText(e.target.value)}
                    placeholder="e.g., Math, Logical Reasoning"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">Areas You Want to Improve</span>
                  <input
                    type="text"
                    value={improvementAreasText}
                    onChange={(e) => setImprovementAreasText(e.target.value)}
                    placeholder="e.g., Public Speaking, Data Structures"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <p className="text-xs text-[#94A3B8]">Select all areas that genuinely spark your curiosity.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {INTEREST_OPTIONS.map((item) => {
                  const selected = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(interests, setInterests, item)}
                      className={`px-4 py-3 rounded-lg border text-sm font-medium text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                          : 'bg-[#090B18] border-white/10 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#CBD5E1]">Collaboration Style</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Independent', 'Team-oriented', 'Balanced'] as WorkStylePreference[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWorkMode(opt)}
                      className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                        workMode === opt
                          ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                          : 'bg-[#090B18] border-white/10 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#CBD5E1]">Preferred Learning Approach</p>
                <div className="grid sm:grid-cols-3 gap-2">
                  {(['Practical / Hands-on', 'Theoretical / Conceptual', 'Mixed'] as LearningStylePreference[]).map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLearningMode(opt)}
                        className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                          learningMode === opt
                            ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                            : 'bg-[#090B18] border-white/10 text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#CBD5E1]">Task Preference</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Creative', 'Analytical', 'Hybrid'] as ThinkingPreference[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTaskMode(opt)}
                      className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                        taskMode === opt
                          ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                          : 'bg-[#090B18] border-white/10 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Preferred Working Environment</span>
                <input
                  type="text"
                  value={workEnvironment}
                  onChange={(e) => setWorkEnvironment(e.target.value)}
                  placeholder="e.g., Remote tech team, research lab, studio, structured corporate office"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">
                  Known Dream Career (optional — leave blank if exploring)
                </span>
                <input
                  type="text"
                  value={dreamCareer}
                  onChange={(e) => setDreamCareer(e.target.value)}
                  placeholder="e.g., Software Developer, Data Scientist, Product Designer"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Industries of Interest (comma-separated)</span>
                <input
                  type="text"
                  value={industriesText}
                  onChange={(e) => setIndustriesText(e.target.value)}
                  placeholder="e.g., EdTech, Clean Energy, Healthcare AI, FinTech"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">What do you hope to achieve in the next 6–12 months?</span>
                <textarea
                  rows={3}
                  value={careerGoals}
                  onChange={(e) => setCareerGoals(e.target.value)}
                  placeholder="e.g., Choose the right stream or build 2 strong portfolio projects before internship season"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </label>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">Preferred Learning Style</span>
                  <input
                    type="text"
                    value={preferredStudyStyle}
                    onChange={(e) => setPreferredStudyStyle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">
                    Weekly Study Availability ({weeklyAvailableHours} hrs/week)
                  </span>
                  <input
                    type="range"
                    min={3}
                    max={25}
                    value={weeklyAvailableHours}
                    onChange={(e) => setWeeklyAvailableHours(Number(e.target.value))}
                    className="w-full accent-[#8B5CF6] mt-2"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-3">
              <p className="text-xs text-[#94A3B8]">
                Select the biggest blockers you want CareerOS to solve first.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {CHALLENGE_OPTIONS.map((item) => {
                  const selected = challenges.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(challenges, setChallenges, item)}
                      className={`px-4 py-3 rounded-lg border text-sm text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                          : 'bg-[#090B18] border-white/10 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep((s) => s - 1) : navigate('landing'))}
              className="px-4 py-2 rounded-lg border border-white/15 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors"
            >
              {step > 1 ? 'Previous' : 'Cancel'}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <span>{step < 6 ? 'Continue' : 'Create My Career Profile'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
