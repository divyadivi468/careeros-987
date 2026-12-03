import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Loader2,
  Map,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { apiAdaptCareerRoadmap, apiGenerateCareerRoadmap } from '../services/aiClient';
import { RoadmapMilestone } from '../types/career';

export const RoadmapPage: React.FC = () => {
  const {
    state,
    navigate,
    selectTargetCareer,
    setRoadmap,
    toggleMilestoneTask,
    setMilestoneStatus,
    applyAdaptedRoadmap,
  } = useCareer();

  const profile = state.profile;
  const roadmap = state.roadmap;

  const [customCareer, setCustomCareer] = useState(profile?.targetCareer || '');

  useEffect(() => {
    if (profile?.targetCareer) {
      setCustomCareer(profile.targetCareer);
    }
  }, [profile?.targetCareer]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'in_progress' | 'upcoming' | 'completed'>('all');
  const [loading, setLoading] = useState(false);
  const [adapting, setAdapting] = useState(false);
  const [adaptModalOpen, setAdaptModalOpen] = useState(false);
  const [adaptReason, setAdaptReason] = useState('');
  const [proposedAdaptation, setProposedAdaptation] = useState<{
    summary: string;
    milestones: RoadmapMilestone[];
  } | null>(null);
  const [error, setError] = useState('');

  if (!profile) {
    return (
      <div className="rounded-xl bg-[#101329] border border-white/10 p-8 text-center space-y-4">
        <p className="text-sm text-[#94A3B8]">Complete onboarding to create your personalized career roadmap.</p>
        <button
          onClick={() => navigate('onboarding')}
          className="px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-sm font-medium"
        >
          Start Onboarding
        </button>
      </div>
    );
  }

  const handleGenerateRoadmap = async (careerOverride?: string) => {
    const chosenCareer = (careerOverride || customCareer || profile.targetCareer || '').trim();
    if (!chosenCareer) {
      setError('Enter or select a target career first.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      if (chosenCareer !== profile.targetCareer) {
        selectTargetCareer(chosenCareer);
      }
      const res = await apiGenerateCareerRoadmap(
        profile,
        chosenCareer,
        state.skills.filter((s) => s.status !== 'gap').map((s) => s.skillName)
      );
      setRoadmap({
        id: `rm-${Date.now()}`,
        studentId: profile.id,
        targetCareer: chosenCareer,
        educationStageNote: res.educationStageNote,
        alternativePathways: res.alternativePathways,
        milestones: res.milestones,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate career roadmap.');
    } finally {
      setLoading(false);
    }
  };

  const handleProposeAdaptation = async () => {
    if (!roadmap || !adaptReason.trim()) return;
    setAdapting(true);
    setError('');
    try {
      const res = await apiAdaptCareerRoadmap(
        profile,
        roadmap.targetCareer,
        roadmap.milestones,
        adaptReason.trim()
      );
      setProposedAdaptation({
        summary: res.adaptationSummary,
        milestones: res.milestones,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to adapt roadmap.');
    } finally {
      setAdapting(false);
    }
  };

  const milestones = roadmap?.milestones || [];
  const hasMilestones = milestones.length > 0;
  const completedCount = milestones.filter((m) => m.status === 'completed').length;
  const progressPct = hasMilestones ? Math.round((completedCount / milestones.length) * 100) : 0;

  const filteredMilestones =
    filterStatus === 'all' ? milestones : milestones.filter((m) => m.status === filterStatus);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">My Career Roadmap</h1>
          <p className="text-sm text-[#94A3B8]">
            Adaptive milestones calibrated for {profile.educationLevel} ({profile.classOrYear}).
          </p>
        </div>

        {hasMilestones && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setProposedAdaptation(null);
                setAdaptModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#101329] hover:border-white/30 text-xs sm:text-sm font-medium text-white whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#22D3EE]" />
              <span>Adjust Roadmap with AI</span>
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-sm text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Goal Selector / Generator */}
      {(!hasMilestones || roadmap?.targetCareer !== profile.targetCareer) && (
        <div className="rounded-xl bg-[#101329] border border-white/10 p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-white">
              {profile.targetCareer
                ? `Generate Adaptive Roadmap for ${profile.targetCareer}`
                : 'Choose Your Target Career'}
            </h2>
            <p className="text-xs text-[#94A3B8]">
              CareerOS adapts milestones to your current education stage rather than showing generic checklists.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={customCareer}
              onChange={(e) => setCustomCareer(e.target.value)}
              placeholder="e.g., Software Developer, Data Scientist, UI/UX Designer"
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            />
            <button
              onClick={() => handleGenerateRoadmap()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Map className="w-4 h-4" />}
              <span>{loading ? 'Building Roadmap...' : 'Generate Roadmap'}</span>
            </button>
          </div>

          {state.savedCareerTitles.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#94A3B8]">Saved careers:</span>
              {state.savedCareerTitles.map((title) => (
                <button
                  key={title}
                  onClick={() => {
                    setCustomCareer(title);
                    handleGenerateRoadmap(title);
                  }}
                  className="px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-white transition-colors"
                >
                  {title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Active Roadmap */}
      {hasMilestones && roadmap && (
        <div className="space-y-6">
          {/* Overview Card */}
          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#22D3EE]">Target Career</p>
                <h2 className="text-xl font-display font-bold text-white">{roadmap.targetCareer}</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono tabular-nums text-2xl font-bold text-white">{progressPct}%</p>
                <p className="text-xs text-[#94A3B8]">
                  {completedCount} of {milestones.length} milestones completed
                </p>
              </div>
            </div>

            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {roadmap.educationStageNote && (
              <p className="text-xs text-[#CBD5E1] leading-relaxed bg-[#090B18] border border-white/[0.07] rounded-lg p-3.5">
                {roadmap.educationStageNote}
              </p>
            )}

            {roadmap.alternativePathways.length > 0 && (
              <p className="text-xs text-[#94A3B8]">
                <span className="text-white font-medium">Alternative Pathways: </span>
                {roadmap.alternativePathways.join(' · ')}
              </p>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#101329] border border-white/[0.08]">
              {(
                [
                  { id: 'all', label: `All (${milestones.length})` },
                  { id: 'in_progress', label: 'In Progress' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'completed', label: `Completed (${completedCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterStatus(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    filterStatus === tab.id ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => navigate('discover')}
              className="text-xs text-[#94A3B8] hover:text-white underline"
            >
              Switch Target Career
            </button>
          </div>

          {/* Interactive Timeline */}
          <div className="space-y-4">
            {filteredMilestones.map((ms) => {
              const isCompleted = ms.status === 'completed';
              const isInProgress = ms.status === 'in_progress';

              return (
                <div
                  key={ms.id}
                  className={`rounded-xl bg-[#101329] border p-6 space-y-4 ${
                    isInProgress
                      ? 'border-[#8B5CF6]/60'
                      : isCompleted
                        ? 'border-[#22C55E]/35'
                        : 'border-white/[0.08]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                        <span className="font-mono tabular-nums text-[#22D3EE]">
                          Milestone {ms.order}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ms.estimatedDuration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">Target: {ms.targetDate}</span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white">{ms.title}</h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={ms.status}
                        aria-label={`Status for ${ms.title}`}
                        onChange={(e) =>
                          setMilestoneStatus(ms.id, e.target.value as RoadmapMilestone['status'])
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#090B18] border border-white/15 text-xs font-medium text-white focus:outline-none focus:border-[#8B5CF6]"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{ms.description}</p>

                  <div className="grid md:grid-cols-2 gap-4 text-xs pt-1">
                    <div className="p-3.5 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1">
                      <p className="font-medium text-white">Why It Matters</p>
                      <p className="text-[#94A3B8] leading-relaxed">{ms.whyItMatters}</p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1">
                      <p className="font-medium text-white">Skills Covered</p>
                      <p className="text-[#CBD5E1]">{ms.skillsRequired.join(' · ')}</p>
                    </div>
                  </div>

                  {/* Practical Tasks */}
                  <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                    <p className="text-xs font-medium text-white">Practical Action Steps</p>
                    <div className="space-y-2">
                      {ms.practicalTasks.map((task) => (
                        <button
                          key={task.id}
                          onClick={() => toggleMilestoneTask(ms.id, task.id)}
                          className="w-full text-left flex items-center gap-2.5 text-xs sm:text-sm py-1 text-[#CBD5E1] hover:text-white"
                        >
                          {task.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                          ) : isInProgress ? (
                            <Clock className="w-4 h-4 text-[#22D3EE] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#94A3B8] shrink-0" />
                          )}
                          <span className={task.completed ? 'line-through text-[#94A3B8]' : ''}>
                            {task.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Verified Learning Resources */}
                  {ms.learningResources.length > 0 && (
                    <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center gap-4 text-xs">
                      <span className="text-[#94A3B8]">Resources:</span>
                      {ms.learningResources.map((res) => (
                        <a
                          key={res.url + res.title}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#22D3EE] hover:underline"
                        >
                          <span>
                            {res.title} ({res.provider})
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Adapt Roadmap Modal (Explicit Student Approval Required Before Overwriting) */}
      {adaptModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full rounded-2xl bg-[#101329] border border-white/15 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-display font-bold text-white">Adapt Your Roadmap</h3>
                <p className="text-xs text-[#94A3B8]">
                  Nothing changes until you review and approve the AI&apos;s proposed updates.
                </p>
              </div>
              <button
                onClick={() => setAdaptModalOpen(false)}
                className="text-xs text-[#94A3B8] hover:text-white"
              >
                Close
              </button>
            </div>

            {!proposedAdaptation ? (
              <div className="space-y-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">
                    What changed or why would you like to adjust?
                  </span>
                  <textarea
                    rows={3}
                    value={adaptReason}
                    onChange={(e) => setAdaptReason(e.target.value)}
                    placeholder="e.g., I have semester exams for 2 weeks and want lighter milestones, or I want to focus on backend APIs next."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                  />
                </label>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setAdaptModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-white/15 text-xs text-[#CBD5E1]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProposeAdaptation}
                    disabled={adapting || !adaptReason.trim()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold disabled:opacity-60"
                  >
                    {adapting ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                    <span>{adapting ? 'Preparing Proposal...' : 'Preview Adjusted Roadmap'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3.5 rounded-lg bg-[#090B18] border border-[#22D3EE]/30 text-xs text-[#CBD5E1]">
                  <strong className="text-[#22D3EE] block mb-1">Proposed Adjustment Summary</strong>
                  {proposedAdaptation.summary}
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {proposedAdaptation.milestones.map((m) => (
                    <div
                      key={m.id}
                      className="p-3 rounded-lg bg-[#090B18] border border-white/[0.07] flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-white">
                          {m.order}. {m.title}
                        </p>
                        <p className="text-[#94A3B8]">{m.estimatedDuration}</p>
                      </div>
                      <span className="text-[#22D3EE] capitalize shrink-0">{m.status.replace('_', ' ')}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
                  <button
                    onClick={() => setProposedAdaptation(null)}
                    className="px-4 py-2 rounded-lg border border-white/15 text-xs text-[#CBD5E1]"
                  >
                    Edit Request
                  </button>
                  <button
                    onClick={() => {
                      applyAdaptedRoadmap(proposedAdaptation.milestones, proposedAdaptation.summary);
                      setAdaptModalOpen(false);
                      setAdaptReason('');
                      setProposedAdaptation(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#22C55E] text-[#090B18] text-xs font-semibold"
                  >
                    Approve & Update Roadmap
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
