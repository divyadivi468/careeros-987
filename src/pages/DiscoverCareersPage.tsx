import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Columns3,
  Compass,
  Loader2,
  Map,
  RotateCcw,
  Target,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { ASSESSMENT_QUESTIONS } from '../data/assessmentQuestions';
import { apiAnalyseStudentInterests, apiGenerateCareerRecommendations } from '../services/aiClient';
import { AssessmentAnswer, CareerRecommendation } from '../types/career';

export const DiscoverCareersPage: React.FC = () => {
  const {
    state,
    navigate,
    saveAssessment,
    setInterestAnalysis,
    selectTargetCareer,
    toggleSavedCareer,
    setRoadmap,
  } = useCareer();

  const profile = state.profile;
  const existingAssessment = state.assessment;

  const [takingAssessment, setTakingAssessment] = useState<boolean>(!existingAssessment);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, AssessmentAnswer>>({});
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingInterests, setLoadingInterests] = useState(false);
  const [error, setError] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedDetail, setSelectedDetail] = useState<CareerRecommendation | null>(null);

  if (!profile) {
    return (
      <div className="rounded-xl bg-[#101329] border border-white/10 p-8 text-center space-y-4">
        <p className="text-sm text-[#94A3B8]">Please complete onboarding first so the AI can personalize career discovery.</p>
        <button
          onClick={() => navigate('onboarding')}
          className="px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-sm font-medium"
        >
          Start Onboarding
        </button>
      </div>
    );
  }

  const currentQ = ASSESSMENT_QUESTIONS[questionIndex];
  const currentAnswer = currentQ ? answersMap[currentQ.id] : undefined;
  const answeredCount = Object.keys(answersMap).length;

  const handleSelectOption = (optionValue: string, optionLabel: string) => {
    setAnswersMap((prev) => ({
      ...prev,
      [currentQ.id]: {
        questionId: currentQ.id,
        questionPrompt: currentQ.prompt,
        selectedValue: optionValue,
        selectedLabel: optionLabel,
      },
    }));
    setError('');
  };

  const handleSubmitAssessment = async () => {
    const orderedAnswers = ASSESSMENT_QUESTIONS.map((q) => answersMap[q.id]).filter(Boolean);
    if (orderedAnswers.length < ASSESSMENT_QUESTIONS.length) {
      setError(`Please answer all ${ASSESSMENT_QUESTIONS.length} questions before generating recommendations.`);
      return;
    }

    setLoadingAi(true);
    setError('');
    try {
      const result = await apiGenerateCareerRecommendations(profile, orderedAnswers);
      saveAssessment({
        id: `assess-${Date.now()}`,
        studentId: profile.id,
        answers: orderedAnswers,
        analysisSummary: result.analysisSummary,
        topStrengths: result.topStrengths,
        recommendedCareers: result.recommendedCareers,
        disclaimer: result.disclaimer,
        completedAt: new Date().toISOString(),
      });
      setTakingAssessment(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate career recommendations.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAnalyseInterests = async () => {
    setLoadingInterests(true);
    setError('');
    try {
      const res = await apiAnalyseStudentInterests(profile);
      setInterestAnalysis(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze interests.');
    } finally {
      setLoadingInterests(false);
    }
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const handleChooseAndOpenRoadmap = (careerTitle: string) => {
    selectTargetCareer(careerTitle);
    // Clear existing roadmap only if switching target career explicitly
    if (state.roadmap && state.roadmap.targetCareer !== careerTitle) {
      setRoadmap({
        id: `rm-pending-${Date.now()}`,
        studentId: profile.id,
        targetCareer: careerTitle,
        educationStageNote: '',
        alternativePathways: [],
        milestones: [],
        updatedAt: new Date().toISOString(),
      });
    }
    navigate('roadmap');
  };

  const comparedCareers =
    existingAssessment?.recommendedCareers.filter((c) => compareIds.includes(c.id)) || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            AI Career Discovery Engine
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Explore career pathways tailored to {profile.name} ({profile.educationLevel}) using a 14-question assessment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleAnalyseInterests}
            disabled={loadingInterests}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#101329] hover:border-white/30 text-xs sm:text-sm font-medium text-white disabled:opacity-60 whitespace-nowrap"
          >
            {loadingInterests ? <Loader2 className="w-4 h-4 animate-spin" /> : <Compass className="w-4 h-4 text-[#22D3EE]" />}
            <span>Analyze My Interests</span>
          </button>

          {existingAssessment && !takingAssessment && (
            <button
              onClick={() => {
                setQuestionIndex(0);
                setTakingAssessment(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs sm:text-sm font-medium whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Assessment</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-sm text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium">Could not complete AI analysis</p>
            <p className="text-xs text-red-200/80">{error}</p>
          </div>
        </div>
      )}

      {/* Optional Interest Synthesis */}
      {state.interestAnalysis && (
        <div className="rounded-xl bg-[#101329] border border-[#22D3EE]/25 p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Profile Interest Synthesis</h2>
            <span className="text-xs text-[#22D3EE]">Exploratory Profile Insight</span>
          </div>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">{state.interestAnalysis.summary}</p>
          <div className="grid sm:grid-cols-2 gap-4 pt-2 text-xs">
            <div>
              <p className="text-[#94A3B8] mb-1">Dominant Themes</p>
              <p className="text-white">{state.interestAnalysis.dominantThemes.join(' · ')}</p>
            </div>
            <div>
              <p className="text-[#94A3B8] mb-1">Working Style Insight</p>
              <p className="text-white">{state.interestAnalysis.workingStyleInsight}</p>
            </div>
          </div>
        </div>
      )}

      {/* Interactive 14-Question Assessment */}
      {takingAssessment ? (
        <div className="rounded-2xl bg-[#101329] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#22D3EE]">{currentQ.category}</p>
              <p className="text-xs font-mono tabular-nums text-[#94A3B8]">
                Question {questionIndex + 1} of {ASSESSMENT_QUESTIONS.length} · {answeredCount} answered
              </p>
            </div>
            {existingAssessment && (
              <button
                onClick={() => setTakingAssessment(false)}
                className="text-xs text-[#94A3B8] hover:text-white"
              >
                View Saved Report
              </button>
            )}
          </div>

          <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
              style={{ width: `${Math.round(((questionIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100)}%` }}
            />
          </div>

          <h2 className="text-xl font-display font-semibold text-white leading-snug">
            {currentQ.prompt}
          </h2>

          <div className="grid sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt) => {
              const selected = currentAnswer?.selectedValue === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelectOption(opt.value, opt.label)}
                  className={`p-4 rounded-xl border text-left space-y-1.5 transition-colors ${
                    selected
                      ? 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-white'
                      : 'bg-[#090B18] border-white/10 text-[#CBD5E1] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-sm font-medium text-white">{opt.label}</span>
                    {selected && <Check className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />}
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{opt.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
              disabled={questionIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-sm text-[#CBD5E1] hover:text-white disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-3">
              {questionIndex < ASSESSMENT_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => {
                    if (!currentAnswer) {
                      setError('Choose one option above before continuing.');
                      return;
                    }
                    setQuestionIndex((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitAssessment}
                  disabled={loadingAi}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold disabled:opacity-60"
                >
                  {loadingAi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analyzing 14 Responses with Gemini...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Career Report</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : existingAssessment ? (
        <div className="space-y-8">
          {/* Summary & Disclaimer */}
          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-bold text-white">Personalized Discovery Report</h2>
              <span className="text-xs text-[#94A3B8] font-mono">
                {existingAssessment.recommendedCareers.length} Career Matches
              </span>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">{existingAssessment.analysisSummary}</p>
            <div className="text-xs text-[#94A3B8]">
              <span className="text-white font-medium">Observed Strengths: </span>
              {existingAssessment.topStrengths.join(' · ')}
            </div>
            <p className="text-xs text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 leading-relaxed">
              {existingAssessment.disclaimer}
            </p>
          </div>

          {/* Side-by-side Compare Panel */}
          {comparedCareers.length >= 2 && (
            <div className="rounded-xl bg-[#101329] border border-[#3B82F6]/35 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white inline-flex items-center gap-2">
                  <Columns3 className="w-4 h-4 text-[#22D3EE]" />
                  <span>Comparing {comparedCareers.length} Career Directions</span>
                </h3>
                <button onClick={() => setCompareIds([])} className="text-xs text-[#94A3B8] hover:text-white">
                  Clear Comparison
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {comparedCareers.map((c) => (
                  <div key={c.id} className="p-4 rounded-lg bg-[#090B18] border border-white/[0.08] space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">{c.title}</span>
                      <span className="font-mono tabular-nums text-[#22D3EE]">{c.compatibilityScore}%</span>
                    </div>
                    <p className="text-[#94A3B8]">{c.educationPath}</p>
                    <p className="text-[#CBD5E1]">
                      <span className="text-[#94A3B8]">Skills: </span>
                      {c.requiredSkills.join(', ')}
                    </p>
                    <p className="text-[#CBD5E1]">
                      <span className="text-[#94A3B8]">First step: </span>
                      {c.beginnerActions[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top Recommended Career Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {existingAssessment.recommendedCareers.map((career) => {
              const isTarget = profile.targetCareer === career.title;
              const isSaved = state.savedCareerTitles.includes(career.title);
              const isCompared = compareIds.includes(career.id);

              return (
                <article
                  key={career.id}
                  className={`rounded-xl bg-[#101329] border p-6 flex flex-col justify-between space-y-5 ${
                    isTarget ? 'border-[#8B5CF6]' : 'border-white/[0.08]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs text-[#94A3B8]">
                          {career.industries.slice(0, 3).join(' · ')}
                        </p>
                        <h3 className="text-xl font-display font-bold text-white">{career.title}</h3>
                      </div>
                      <span className="font-mono tabular-nums text-sm font-semibold text-[#22D3EE] shrink-0">
                        {career.compatibilityScore}% match
                      </span>
                    </div>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed">{career.reason}</p>

                    <div className="space-y-2 pt-2 border-t border-white/[0.08] text-xs">
                      <p className="text-[#94A3B8]">
                        <span className="text-white font-medium">Interest Fit: </span>
                        {career.interestCompatibility}
                      </p>
                      <p className="text-[#94A3B8]">
                        <span className="text-white font-medium">Education Path: </span>
                        {career.educationPath}
                      </p>
                      <p className="text-[#94A3B8]">
                        <span className="text-white font-medium">Essential Skills: </span>
                        {career.requiredSkills.join(' · ')}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <p className="text-xs font-medium text-white">Beginner-Friendly Actions</p>
                      <ul className="space-y-1 text-xs text-[#CBD5E1] list-disc pl-4">
                        {career.beginnerActions.map((act) => (
                          <li key={act}>{act}</li>
                        ))}
                      </ul>
                    </div>

                    {career.alternativePathways.length > 0 && (
                      <p className="text-xs text-[#94A3B8]">
                        <span className="text-white font-medium">Alternative Pathways: </span>
                        {career.alternativePathways.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleChooseAndOpenRoadmap(career.title)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <Target className="w-3.5 h-3.5" />
                      <span>{isTarget ? 'Open Roadmap' : 'Select Target & Build Roadmap'}</span>
                    </button>

                    <button
                      onClick={() => toggleSavedCareer(career.title)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        isSaved
                          ? 'border-[#22D3EE]/50 text-[#22D3EE] bg-[#22D3EE]/10'
                          : 'border-white/15 text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>

                    <button
                      onClick={() => toggleCompare(career.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        isCompared
                          ? 'border-[#3B82F6] text-white bg-[#3B82F6]/20'
                          : 'border-white/15 text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <Columns3 className="w-3.5 h-3.5" />
                      <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                    </button>

                    <button
                      onClick={() => setSelectedDetail(career)}
                      className="text-xs text-[#94A3B8] hover:text-white ml-auto"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Career Detail Modal */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="max-w-lg w-full rounded-2xl bg-[#101329] border border-white/15 p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#22D3EE] font-mono tabular-nums">
                  {selectedDetail.compatibilityScore}% Compatibility
                </p>
                <h3 className="text-xl font-display font-bold text-white">{selectedDetail.title}</h3>
              </div>
              <button
                onClick={() => setSelectedDetail(null)}
                className="text-xs text-[#94A3B8] hover:text-white"
              >
                Close
              </button>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">{selectedDetail.reason}</p>
            <div className="space-y-2 text-xs text-[#94A3B8]">
              <p>
                <strong className="text-white">Education Pathway:</strong> {selectedDetail.educationPath}
              </p>
              <p>
                <strong className="text-white">Required Skills:</strong> {selectedDetail.requiredSkills.join(' · ')}
              </p>
              <p>
                <strong className="text-white">Alternative Roles:</strong>{' '}
                {selectedDetail.alternativePathways.join(' · ')}
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex justify-end gap-2">
              <button
                onClick={() => {
                  const title = selectedDetail.title;
                  setSelectedDetail(null);
                  handleChooseAndOpenRoadmap(title);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold"
              >
                <Map className="w-3.5 h-3.5" />
                <span>Set Target & Open Roadmap</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
