import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Compass,
  FolderKanban,
  Map,
  MessageSquare,
  Search,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { SAMPLE_OPPORTUNITIES } from '../data/opportunitiesData';

export const DashboardPage: React.FC = () => {
  const { state, navigate, readiness, updateWeeklyTaskStatus } = useCareer();
  const profile = state.profile;

  const totalMilestones = state.roadmap?.milestones.length || 0;
  const completedMilestones = state.roadmap?.milestones.filter((m) => m.status === 'completed').length || 0;
  const activeMilestone =
    state.roadmap?.milestones.find((m) => m.status === 'in_progress') ||
    state.roadmap?.milestones.find((m) => m.status === 'upcoming');

  const acquiredSkills = state.skills.filter((s) => s.status === 'acquired').length;
  const learningSkills = state.skills.filter((s) => s.status === 'learning').length;
  const completedProjects = state.projects.filter((p) => p.status === 'completed').length;
  const activeProjects = state.projects.filter((p) => p.status === 'in_progress');

  const weeklyTasks = state.weeklyPlan?.tasks || [];
  const completedWeekly = weeklyTasks.filter((t) => t.status === 'completed').length;
  const todaysActionTasks = weeklyTasks.filter((t) => t.status !== 'skipped').slice(0, 3);

  const relevantOpportunities = SAMPLE_OPPORTUNITIES.filter((opp) =>
    profile ? opp.educationLevels.includes(profile.educationLevel) : true
  ).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Welcome back, {profile?.name || 'Student'}!
          </h1>
          <p className="text-sm text-[#94A3B8]">
            {profile?.educationLevel} · {profile?.classOrYear} ·{' '}
            {profile?.targetCareer ? `Target: ${profile.targetCareer}` : 'Target career not selected yet'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!state.assessment && (
            <button
              onClick={() => navigate('discover')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              <span>Take AI Discovery Assessment</span>
            </button>
          )}
          <button
            onClick={() => navigate('mentor')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#101329] hover:border-[#8B5CF6]/50 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 text-[#22D3EE]" />
            <span>Ask CareerOS Mentor</span>
          </button>
        </div>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-2">
          <p className="text-xs text-[#94A3B8]">Career Readiness</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-white">{readiness.overallScore}%</p>
          <p className="text-xs text-[#94A3B8]">Calculated from actual milestones, skills & tasks</p>
        </div>

        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-2">
          <p className="text-xs text-[#94A3B8]">Skills Learned</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-white">{acquiredSkills}</p>
          <p className="text-xs text-[#94A3B8]">{learningSkills} currently in progress</p>
        </div>

        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-2">
          <p className="text-xs text-[#94A3B8]">Projects Completed</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-white">{completedProjects}</p>
          <p className="text-xs text-[#94A3B8]">{activeProjects.length} active build(s)</p>
        </div>

        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-2">
          <p className="text-xs text-[#94A3B8]">Roadmap Milestones</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-white">
            {completedMilestones}/{totalMilestones}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {totalMilestones > 0 ? 'Adaptive milestone tracker' : 'Generate roadmap to begin'}
          </p>
        </div>
      </div>

      {/* Main Grid: Career Goal + Today's Action Plan */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* A. Career Goal & C. Career Roadmap */}
        <div className="lg:col-span-7 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <p className="text-xs text-[#94A3B8]">Active Career Goal</p>
              <h2 className="text-xl font-display font-bold text-white">
                {profile?.targetCareer || 'No Target Career Selected'}
              </h2>
            </div>
            <button
              onClick={() => navigate(profile?.targetCareer ? 'roadmap' : 'discover')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:underline whitespace-nowrap"
            >
              <span>{profile?.targetCareer ? 'Open Full Roadmap' : 'Discover Careers'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {state.roadmap ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Roadmap Completion</span>
                <span className="font-mono tabular-nums text-white">
                  {totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
                  style={{
                    width: `${totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0}%`,
                  }}
                />
              </div>

              {activeMilestone && (
                <div className="p-4 rounded-xl bg-[#090B18] border border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#22D3EE]">
                      Next Milestone · {activeMilestone.estimatedDuration}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#94A3B8]">
                      Goal: {activeMilestone.targetDate}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">{activeMilestone.title}</p>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{activeMilestone.description}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#090B18] border border-white/[0.08] space-y-3">
              <p className="text-sm text-[#CBD5E1]">
                {profile?.targetCareer
                  ? `You selected ${profile.targetCareer}. Generate your adaptive roadmap to unlock milestones.`
                  : 'Complete the AI Career Discovery assessment to compare top career options and generate your adaptive roadmap.'}
              </p>
              <button
                onClick={() => navigate(profile?.targetCareer ? 'roadmap' : 'discover')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-medium hover:bg-[#7C3AED] transition-colors"
              >
                <Map className="w-4 h-4" />
                <span>{profile?.targetCareer ? 'Generate Roadmap' : 'Start Career Discovery'}</span>
              </button>
            </div>
          )}
        </div>

        {/* B. Today's Action Plan */}
        <div className="lg:col-span-5 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Today&apos;s Action Plan</h2>
              <p className="text-xs text-[#94A3B8]">Top 3 recommended steps from your weekly schedule</p>
            </div>
            <button
              onClick={() => navigate('planner')}
              className="text-xs font-medium text-[#22D3EE] hover:underline whitespace-nowrap"
            >
              Weekly Planner
            </button>
          </div>

          {todaysActionTasks.length > 0 ? (
            <div className="space-y-2.5">
              {todaysActionTasks.map((task) => {
                const done = task.status === 'completed';
                return (
                  <button
                    key={task.id}
                    onClick={() => updateWeeklyTaskStatus(task.id, done ? 'pending' : 'completed')}
                    className="w-full text-left p-3.5 rounded-lg bg-[#090B18] border border-white/[0.08] hover:border-white/20 transition-colors flex items-start gap-3"
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className={`text-sm font-medium ${done ? 'line-through text-[#94A3B8]' : 'text-white'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-[#94A3B8]">
                        {task.day} · {task.category} · {task.durationMinutes} min
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-[#090B18] border border-white/[0.08] space-y-3">
              <p className="text-xs text-[#94A3B8]">
                No weekly action plan generated yet. Create a tailored Monday–Sunday plan in seconds.
              </p>
              <button
                onClick={() => navigate('planner')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#3B82F6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Generate Weekly Plan</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* D. Learning Progress, E. Project Progress, H. Weekly Progress */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Learning Progress */}
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Learning Progress</h2>
            <BookOpen className="w-4 h-4 text-[#8B5CF6]" />
          </div>
          {state.skills.length > 0 ? (
            <div className="space-y-3">
              {state.skills.slice(0, 4).map((sk) => (
                <div key={sk.id} className="flex items-center justify-between text-xs border-b border-white/[0.06] pb-2">
                  <span className="text-[#CBD5E1] truncate pr-2">{sk.skillName}</span>
                  <span
                    className={`font-medium shrink-0 ${
                      sk.status === 'acquired'
                        ? 'text-[#22C55E]'
                        : sk.status === 'learning'
                          ? 'text-[#22D3EE]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    {sk.status === 'acquired' ? 'Acquired' : sk.status === 'learning' ? 'Learning' : 'Gap'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#94A3B8]">Generate a roadmap or open Learning Hub to populate target skills.</p>
          )}
          <button
            onClick={() => navigate('learning')}
            className="text-xs font-medium text-[#22D3EE] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Learning Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Project Progress */}
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Project Progress</h2>
            <FolderKanban className="w-4 h-4 text-[#3B82F6]" />
          </div>
          {state.projects.length > 0 ? (
            <div className="space-y-3">
              {state.projects.slice(0, 3).map((proj) => {
                const doneTasks = proj.tasks.filter((t) => t.completed).length;
                return (
                  <div key={proj.id} className="space-y-1 border-b border-white/[0.06] pb-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-white truncate">{proj.projectName}</span>
                      <span className="font-mono tabular-nums text-[#94A3B8] shrink-0">
                        {doneTasks}/{proj.tasks.length}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8]">
                      {proj.difficulty} · {proj.status.replace('_', ' ')}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#94A3B8]">Visit Project Studio to generate beginner-to-advanced project specs.</p>
          )}
          <button
            onClick={() => navigate('projects')}
            className="text-xs font-medium text-[#22D3EE] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Project Studio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Weekly Consistency Chart */}
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Weekly Execution</h2>
            <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
              {weeklyTasks.length > 0 ? `${completedWeekly}/${weeklyTasks.length} tasks` : '0 tasks'}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((shortDay) => {
              const dayTasks = weeklyTasks.filter((t) => t.day.startsWith(shortDay));
              const done = dayTasks.some((t) => t.status === 'completed');
              const hasTask = dayTasks.length > 0;
              return (
                <div key={shortDay} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-md transition-all ${
                      done
                        ? 'h-16 bg-gradient-to-t from-[#8B5CF6] to-[#22D3EE]'
                        : hasTask
                          ? 'h-10 bg-white/15'
                          : 'h-3 bg-white/[0.05]'
                    }`}
                  />
                  <span className="text-[10px] font-mono text-[#94A3B8]">{shortDay}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => navigate('progress')}
            className="text-xs font-medium text-[#22D3EE] hover:underline inline-flex items-center gap-1"
          >
            <span>View Readiness Breakdown</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* F. Recommended Opportunities & G. AI Mentor Shortcut */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Recommended Opportunities (Sample Directory)</h2>
              <p className="text-xs text-[#94A3B8]">Filtered for {profile?.educationLevel || 'your stage'}</p>
            </div>
            <button
              onClick={() => navigate('opportunities')}
              className="text-xs font-medium text-[#22D3EE] hover:underline inline-flex items-center gap-1"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Browse All</span>
            </button>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {relevantOpportunities.map((opp) => (
              <div key={opp.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{opp.name}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {opp.category} · {opp.mode} · {opp.organiser}
                  </p>
                </div>
                <button
                  onClick={() => navigate('opportunities')}
                  className="text-xs text-[#22D3EE] hover:underline shrink-0 text-left sm:text-right"
                >
                  Inspect & Bookmark
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl bg-gradient-to-br from-[#151935] to-[#101329] border border-[#8B5CF6]/30 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#22D3EE]">CareerOS Mentor</p>
            <h2 className="text-lg font-display font-bold text-white">Need clarity on what to do next?</h2>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Your mentor already knows your target goal, active milestone, and skill gaps—ask for today&apos;s plan or project guidance.
            </p>
          </div>
          <button
            onClick={() => navigate('mentor')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Open AI Career Mentor</span>
          </button>
        </div>
      </div>
    </div>
  );
};
