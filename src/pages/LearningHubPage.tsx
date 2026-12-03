import React, { useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  Plus,
  RefreshCw,
  Star,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { apiGenerateLearningPlan, apiIdentifySkillGaps } from '../services/aiClient';
import { SkillRecord } from '../types/career';

export const LearningHubPage: React.FC = () => {
  const {
    state,
    updateSkillStatus,
    addCustomSkill,
    setLearningPlan,
    toggleDailyLearningTask,
    toggleSaveResource,
    toggleCompleteResource,
    rateResource,
  } = useCareer();

  const profile = state.profile;
  const targetCareer = profile?.targetCareer || 'Software Developer';

  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Saved'>('All');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<SkillRecord['category']>('Technical');
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [loadingGaps, setLoadingGaps] = useState(false);
  const [error, setError] = useState('');

  if (!profile) return null;

  const handleGenerateLearningPlan = async () => {
    setLoadingPlan(true);
    setError('');
    try {
      const res = await apiGenerateLearningPlan(profile, targetCareer, state.skills);
      setLearningPlan(
        {
          careerGoal: targetCareer,
          weeklyStudyFocus: res.weeklyStudyFocus,
          recommendedPaths: res.recommendedPaths,
          dailyTasks: res.dailyTasks,
          skillGapsSummary: state.learningPlan?.skillGapsSummary || [],
          updatedAt: new Date().toISOString(),
        },
        res.resources
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate learning plan.');
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleIdentifyGaps = async () => {
    setLoadingGaps(true);
    setError('');
    try {
      const res = await apiIdentifySkillGaps(profile, targetCareer, state.skills);
      setLearningPlan({
        careerGoal: targetCareer,
        weeklyStudyFocus:
          state.learningPlan?.weeklyStudyFocus || `Focused skill growth toward ${targetCareer}.`,
        recommendedPaths: state.learningPlan?.recommendedPaths || [],
        dailyTasks: state.learningPlan?.dailyTasks || [],
        skillGapsSummary: res.skillGaps,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to analyze skill gaps.');
    } finally {
      setLoadingGaps(false);
    }
  };

  const filteredResources = state.resources.filter((r) => {
    if (levelFilter === 'All') return true;
    if (levelFilter === 'Saved') return r.saved;
    return r.level === levelFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">AI Learning Hub</h1>
          <p className="text-sm text-[#94A3B8]">
            Skill gap tracking, structured paths, and verified study resources for {targetCareer}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleIdentifyGaps}
            disabled={loadingGaps}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#101329] hover:border-white/30 text-xs sm:text-sm font-medium text-white disabled:opacity-60 whitespace-nowrap"
          >
            {loadingGaps ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4 text-[#22D3EE]" />}
            <span>Analyze Skill Gaps</span>
          </button>

          <button
            onClick={handleGenerateLearningPlan}
            disabled={loadingPlan}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs sm:text-sm font-semibold disabled:opacity-60 whitespace-nowrap"
          >
            {loadingPlan ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            <span>{state.learningPlan ? 'Request New Learning Plan' : 'Generate Learning Plan'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-sm text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Skill Tracker & Skill Gaps */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-white">Your Skill Matrix</h2>
              <p className="text-xs text-[#94A3B8]">Update skill states as you learn and practice</p>
            </div>
            <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
              {state.skills.filter((s) => s.status === 'acquired').length}/{state.skills.length} acquired
            </span>
          </div>

          {/* Add Custom Skill */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustomSkill(newSkillName, newSkillCat, 'Beginner');
              setNewSkillName('');
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="text"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              placeholder="Add a skill (e.g., SQL, React, Linear Algebra)"
              className="flex-1 px-3.5 py-2 rounded-lg bg-[#090B18] border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            />
            <select
              value={newSkillCat}
              onChange={(e) => setNewSkillCat(e.target.value as SkillRecord['category'])}
              className="px-3 py-2 rounded-lg bg-[#090B18] border border-white/15 text-xs text-white"
            >
              <option value="Technical">Technical</option>
              <option value="Core">Core</option>
              <option value="Tools">Tools</option>
              <option value="Soft Skills">Soft Skills</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Skill</span>
            </button>
          </form>

          <div className="divide-y divide-white/[0.08]">
            {state.skills.length === 0 ? (
              <p className="text-xs text-[#94A3B8] py-4">No skills tracked yet. Add skills above or generate a learning plan.</p>
            ) : (
              state.skills.map((skill) => (
                <div key={skill.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{skill.skillName}</p>
                    <p className="text-xs text-[#94A3B8]">
                      {skill.category} · Current: {skill.proficiencyLevel}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#090B18] border border-white/[0.08]">
                    {(
                      [
                        { id: 'gap', label: 'Gap' },
                        { id: 'learning', label: 'Learning' },
                        { id: 'acquired', label: 'Acquired' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        onClick={() => updateSkillStatus(skill.id, st.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                          skill.status === st.id
                            ? st.id === 'acquired'
                              ? 'bg-[#22C55E]/20 text-[#22C55E]'
                              : st.id === 'learning'
                                ? 'bg-[#3B82F6]/25 text-[#22D3EE]'
                                : 'bg-white/10 text-white'
                            : 'text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Skill Gap Analysis & Daily Tasks */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <h2 className="text-base font-semibold text-white">Priority Skill Gaps</h2>
            {state.learningPlan?.skillGapsSummary?.length ? (
              <div className="space-y-3">
                {state.learningPlan.skillGapsSummary.map((gap) => (
                  <div key={gap.skill} className="p-3.5 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{gap.skill}</span>
                      <span className="text-[#22D3EE]">{gap.priority} Priority</span>
                    </div>
                    <p className="text-xs text-[#94A3B8]">{gap.reason}</p>
                    <p className="text-xs text-[#CBD5E1]">Next: {gap.nextAction}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#94A3B8]">
                Click &ldquo;Analyze Skill Gaps&rdquo; above to get a prioritized breakdown for {targetCareer}.
              </p>
            )}
          </div>

          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <h2 className="text-base font-semibold text-white">Daily Learning Tasks</h2>
            {state.learningPlan?.dailyTasks?.length ? (
              <div className="space-y-2">
                {state.learningPlan.dailyTasks.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => toggleDailyLearningTask(t.id)}
                    className="w-full text-left p-3 rounded-lg bg-[#090B18] border border-white/[0.07] flex items-start gap-2.5 text-xs"
                  >
                    {t.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className={t.completed ? 'line-through text-[#94A3B8]' : 'text-white'}>{t.title}</p>
                      <p className="text-[11px] text-[#94A3B8] font-mono">{t.durationMinutes} mins</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#94A3B8]">Generate a learning plan to populate daily study tasks.</p>
            )}
          </div>
        </div>
      </div>

      {/* Beginner / Intermediate / Advanced Learning Paths */}
      {state.learningPlan?.recommendedPaths?.length ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-display font-bold text-white">Structured Learning Progression</h2>
            <span className="text-xs text-[#94A3B8]">{state.learningPlan.weeklyStudyFocus}</span>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {state.learningPlan.recommendedPaths.map((path) => (
              <div key={path.level + path.focusTitle} className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-3">
                <span className="text-xs font-medium text-[#22D3EE]">{path.level} Stage</span>
                <h3 className="text-base font-semibold text-white">{path.focusTitle}</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{path.description}</p>
                <p className="text-xs text-[#CBD5E1] pt-2 border-t border-white/[0.08]">
                  {path.skills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Verified Learning Resources */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-display font-bold text-white">Curated Verified Resources</h2>
            <p className="text-xs text-[#94A3B8]">
              Bookmark, complete, and rate authentic documentation and course platforms.
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#101329] border border-white/[0.08]">
            {(['All', 'Beginner', 'Intermediate', 'Advanced', 'Saved'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  levelFilter === lvl ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {filteredResources.length === 0 ? (
          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 text-center text-xs text-[#94A3B8]">
            No resources match this filter yet. Click &ldquo;Generate Learning Plan&rdquo; to curate verified resources.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filteredResources.map((res) => (
              <div
                key={res.id}
                className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                    <span>
                      {res.provider} · {res.level} · {res.type}
                    </span>
                    <span className="font-mono tabular-nums">{res.estimatedHours}h</span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{res.title}</h3>
                  <p className="text-xs text-[#22D3EE]">Skill: {res.skillTag}</p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleCompleteResource(res.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        res.completed
                          ? 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E]'
                          : 'border-white/15 text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{res.completed ? 'Completed' : 'Mark Done'}</span>
                    </button>

                    <button
                      onClick={() => toggleSaveResource(res.id)}
                      aria-label="Save resource"
                      className={`p-1.5 rounded-lg border transition-colors ${
                        res.saved
                          ? 'border-[#22D3EE]/50 text-[#22D3EE] bg-[#22D3EE]/10'
                          : 'border-white/15 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-0.5 pl-1" aria-label="Rate resource">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => rateResource(res.id, star)}
                          className="p-0.5"
                          title={`Rate ${star} out of 5`}
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              (res.rating || 0) >= star
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-[#64748B]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline whitespace-nowrap"
                  >
                    <span>Open Resource</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
