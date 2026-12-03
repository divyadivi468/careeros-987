import React from 'react';
import { ArrowRight, Info, Minus, Plus } from 'lucide-react';
import { useCareer } from '../context/CareerContext';

export const ProgressPage: React.FC = () => {
  const { state, readiness, navigate, setHackathonsParticipated } = useCareer();
  const profile = state.profile;
  if (!profile) return null;

  const totalMilestones = state.roadmap?.milestones.length || 0;
  const completedMilestones = state.roadmap?.milestones.filter((m) => m.status === 'completed').length || 0;
  const acquiredSkills = state.skills.filter((s) => s.status === 'acquired');
  const gapSkills = state.skills.filter((s) => s.status === 'gap');
  const completedResources = state.resources.filter((r) => r.completed).length;
  const completedProjects = state.projects.filter((p) => p.status === 'completed').length;
  const appliedOpps = state.opportunityTracking.filter((o) => o.status === 'applied' || o.status === 'completed').length;
  const weeklyDone = state.weeklyPlan?.tasks.filter((t) => t.status === 'completed').length || 0;
  const weeklyTotal = state.weeklyPlan?.tasks.length || 0;

  const nextMilestones = state.roadmap?.milestones.filter((m) => m.status !== 'completed').slice(0, 3) || [];

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Progress & Career Readiness
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Transparent metrics reflecting your completed discovery, milestones, skills, and builds.
        </p>
      </div>

      {/* Transparent Readiness Breakdown */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1">
            <p className="text-xs text-[#22D3EE]">Career Readiness Indicator</p>
            <h2 className="text-3xl font-mono font-bold tabular-nums text-white">
              {readiness.overallScore} / 100
            </h2>
          </div>

          <div className="max-w-lg flex items-start gap-2.5 text-xs text-[#CBD5E1] bg-[#090B18] border border-white/[0.07] rounded-lg p-3">
            <Info className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              This score is strictly a sum of your completed activities across five unweighted/weighted milestones below. It helps organize your next actions—it does not measure your worth or guarantee employment.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {readiness.components.map((comp) => {
            const pct = Math.round((comp.points / comp.maxPoints) * 100);
            return (
              <div key={comp.label} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-white">{comp.label}</span>
                  <span className="font-mono tabular-nums text-[#CBD5E1]">
                    {comp.points} / {comp.maxPoints} pts ({comp.detail})
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Activity Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Discovery Assessment</p>
          <p className="text-lg font-semibold text-white">{state.assessment ? 'Completed' : 'Pending'}</p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Milestones Done</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">
            {completedMilestones}/{totalMilestones}
          </p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Resources Completed</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">{completedResources}</p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Applications Submitted</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">{appliedOpps}</p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Skills Acquired</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">{acquiredSkills.length}</p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Projects Completed</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">{completedProjects}</p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-1">
          <p className="text-xs text-[#94A3B8]">Weekly Consistency</p>
          <p className="text-lg font-mono font-bold tabular-nums text-white">
            {weeklyTotal > 0 ? `${Math.round((weeklyDone / weeklyTotal) * 100)}%` : '0%'}
          </p>
        </div>
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-2">
          <p className="text-xs text-[#94A3B8]">Hackathons Joined</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setHackathonsParticipated(state.hackathonsParticipated - 1)}
              aria-label="Decrease hackathons"
              className="p-1 rounded border border-white/15 text-[#CBD5E1] hover:text-white"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-lg font-mono font-bold tabular-nums text-white">
              {state.hackathonsParticipated}
            </span>
            <button
              onClick={() => setHackathonsParticipated(state.hackathonsParticipated + 1)}
              aria-label="Increase hackathons"
              className="p-1 rounded border border-white/15 text-[#CBD5E1] hover:text-white"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Strengths, Gaps, Next Milestones */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-3">
          <h2 className="text-base font-semibold text-white">Strengths</h2>
          {acquiredSkills.length > 0 || profile.strongSubjects.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-[#CBD5E1] list-disc pl-4">
              {profile.strongSubjects.map((s) => (
                <li key={s}>{s} (Academic Strength)</li>
              ))}
              {acquiredSkills.map((s) => (
                <li key={s.id}>{s.skillName} ({s.proficiencyLevel})</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#94A3B8]">Log acquired skills in Learning Hub to highlight strengths.</p>
          )}
        </div>

        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-3">
          <h2 className="text-base font-semibold text-white">Active Skill Gaps</h2>
          {gapSkills.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-[#CBD5E1] list-disc pl-4">
              {gapSkills.slice(0, 6).map((s) => (
                <li key={s.id}>{s.skillName}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#94A3B8]">No outstanding skill gaps tracked right now.</p>
          )}
          <button
            onClick={() => navigate('learning')}
            className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
          >
            <span>Bridge gaps in Learning Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-3">
          <h2 className="text-base font-semibold text-white">Upcoming Milestones</h2>
          {nextMilestones.length > 0 ? (
            <ul className="space-y-2 text-xs text-[#CBD5E1]">
              {nextMilestones.map((m) => (
                <li key={m.id} className="border-b border-white/[0.06] pb-2">
                  <p className="font-medium text-white">{m.title}</p>
                  <p className="text-[#94A3B8]">{m.estimatedDuration}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#94A3B8]">Generate a roadmap to view upcoming milestones.</p>
          )}
          <button
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
          >
            <span>Open Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
