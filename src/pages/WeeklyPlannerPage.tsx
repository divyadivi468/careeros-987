import React, { useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Circle,
  Loader2,
  RefreshCw,
  SkipForward,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { apiGenerateWeeklyActionPlan } from '../services/aiClient';
import { DayOfWeek } from '../types/career';

const DAYS: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const WeeklyPlannerPage: React.FC = () => {
  const { state, setWeeklyPlan, updateWeeklyTaskStatus, rescheduleWeeklyTask } = useCareer();
  const profile = state.profile;
  const plan = state.weeklyPlan;

  const [dailyMinutes, setDailyMinutes] = useState<number>(plan?.dailyAvailabilityMinutes || 45);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!profile) return null;

  const targetCareer = profile.targetCareer || 'Career Exploration';

  const handleGeneratePlan = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiGenerateWeeklyActionPlan(
        profile,
        targetCareer,
        dailyMinutes,
        state.roadmap,
        state.projects,
        state.skills
      );
      setWeeklyPlan({
        id: `wp-${Date.now()}`,
        studentId: profile.id,
        weekStartDate: new Date().toISOString().split('T')[0],
        weeklyGoals: res.weeklyGoals,
        dailyAvailabilityMinutes: dailyMinutes,
        tasks: res.tasks,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate weekly plan.');
    } finally {
      setLoading(false);
    }
  };

  const tasks = plan?.tasks || [];
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const activeTotal = tasks.filter((t) => t.status !== 'skipped').length;
  const completionPct = activeTotal > 0 ? Math.round((completedCount / activeTotal) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Personal AI Weekly Planner
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Actionable daily schedule balancing milestones, projects, and skill revision for {targetCareer}.
          </p>
        </div>
      </div>

      {/* Availability & Generator Bar */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 flex-1 max-w-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#CBD5E1]">Daily Study Availability</span>
            <span className="font-mono tabular-nums text-[#22D3EE] font-semibold">
              {dailyMinutes} mins / day
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={120}
            step={5}
            value={dailyMinutes}
            onChange={(e) => setDailyMinutes(Number(e.target.value))}
            className="w-full accent-[#8B5CF6]"
          />
        </div>

        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold disabled:opacity-60 whitespace-nowrap"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : plan ? (
            <RefreshCw className="w-4 h-4" />
          ) : (
            <CalendarDays className="w-4 h-4" />
          )}
          <span>{loading ? 'Generating Plan...' : plan ? 'Regenerate Weekly Plan' : 'Generate Weekly Plan'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-sm text-red-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {plan ? (
        <div className="space-y-6">
          {/* Completion & Goals */}
          <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-white">This Week&apos;s Focus Goals</h2>
                <p className="text-xs text-[#94A3B8] font-mono">Week of {plan.weekStartDate}</p>
              </div>
              <div className="text-right">
                <p className="font-mono tabular-nums text-2xl font-bold text-white">{completionPct}%</p>
                <p className="text-xs text-[#94A3B8]">
                  {completedCount}/{activeTotal} active tasks done
                </p>
              </div>
            </div>

            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            <ul className="grid sm:grid-cols-3 gap-3 pt-2">
              {plan.weeklyGoals.map((goal, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-lg bg-[#090B18] border border-white/[0.07] text-xs text-[#CBD5E1] leading-relaxed"
                >
                  {goal}
                </li>
              ))}
            </ul>
          </div>

          {/* Monday to Sunday Schedule */}
          <div className="space-y-3">
            {DAYS.map((day) => {
              const dayTasks = tasks.filter((t) => t.day === day);
              return (
                <div
                  key={day}
                  className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">{day}</h3>
                    <span className="text-xs text-[#94A3B8] font-mono tabular-nums">
                      {dayTasks.reduce((acc, t) => acc + t.durationMinutes, 0)} mins planned
                    </span>
                  </div>

                  {dayTasks.length === 0 ? (
                    <p className="text-xs text-[#64748B]">Rest day or open buffer slot.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {dayTasks.map((task) => {
                        const done = task.status === 'completed';
                        const skipped = task.status === 'skipped';
                        return (
                          <div
                            key={task.id}
                            className="p-3.5 rounded-lg bg-[#090B18] border border-white/[0.07] flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <button
                                onClick={() =>
                                  updateWeeklyTaskStatus(task.id, done ? 'pending' : 'completed')
                                }
                                aria-label={`Toggle completion for ${task.title}`}
                                className="mt-0.5 shrink-0"
                              >
                                {done ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-[#94A3B8] hover:text-white" />
                                )}
                              </button>
                              <div className="space-y-1 min-w-0">
                                <p
                                  className={`text-sm font-medium ${
                                    done
                                      ? 'line-through text-[#94A3B8]'
                                      : skipped
                                        ? 'text-[#64748B] line-through'
                                        : 'text-white'
                                  }`}
                                >
                                  {task.title}
                                </p>
                                <p className="text-xs text-[#94A3B8]">
                                  {task.category} · {task.durationMinutes} min · {task.whyItMatters}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 pl-8 lg:pl-0">
                              <select
                                value={task.day}
                                aria-label={`Reschedule ${task.title}`}
                                onChange={(e) => rescheduleWeeklyTask(task.id, e.target.value as DayOfWeek)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#101329] border border-white/15 text-xs text-[#CBD5E1]"
                              >
                                {DAYS.map((d) => (
                                  <option key={d} value={d}>
                                    {d}
                                  </option>
                                ))}
                              </select>

                              <button
                                onClick={() =>
                                  updateWeeklyTaskStatus(task.id, skipped ? 'pending' : 'skipped')
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 text-xs text-[#94A3B8] hover:text-white"
                              >
                                <SkipForward className="w-3.5 h-3.5" />
                                <span>{skipped ? 'Restore' : 'Skip'}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-8 text-center space-y-3">
          <CalendarDays className="w-8 h-8 text-[#8B5CF6] mx-auto" />
          <p className="text-sm text-[#CBD5E1]">No weekly action plan created yet.</p>
          <p className="text-xs text-[#94A3B8]">
            Set your daily minutes above and click &ldquo;Generate Weekly Plan&rdquo; to create a Monday–Sunday schedule.
          </p>
        </div>
      )}
    </div>
  );
};
