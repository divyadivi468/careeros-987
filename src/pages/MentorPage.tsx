import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Loader2,
  PlusCircle,
  Send,
  Target,
  Trash2,
} from 'lucide-react';
import { MarkdownText } from '../components/MarkdownText';
import { useCareer } from '../context/CareerContext';
import { apiChatWithCareerMentor } from '../services/aiClient';
import { MentorMessage } from '../types/career';

const MENTOR_AVATAR = '/src/assets/images/mentor_avatar_ai_1796288483968.jpg';

const SUGGESTED_PROMPTS = [
  'What should I do today?',
  'What should I learn this month?',
  'Which project should I build next?',
  'Am I ready for an internship?',
  'Which hackathon suits my current skills?',
  'Can I change my career path?',
];

export const MentorPage: React.FC = () => {
  const {
    state,
    navigate,
    addMentorMessage,
    addMentorTasksToPlan,
    selectTargetCareer,
    clearMentorHistory,
  } = useCareer();

  const profile = state.profile;
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefill = sessionStorage.getItem('careeros_mentor_prefill');
    if (prefill) {
      setInput(prefill);
      sessionStorage.removeItem('careeros_mentor_prefill');
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.mentorMessages.length, sending]);

  if (!profile) return null;

  const activeMilestone =
    state.roadmap?.milestones.find((m) => m.status === 'in_progress') ||
    state.roadmap?.milestones.find((m) => m.status === 'upcoming');

  const buildSnapshot = () => ({
    studentName: profile.name,
    educationLevel: profile.educationLevel,
    classOrYear: profile.classOrYear,
    stream: profile.stream,
    interests: profile.interests,
    strongSubjects: profile.strongSubjects,
    challenges: profile.challenges,
    targetCareer: profile.targetCareer,
    weeklyAvailableHours: profile.weeklyAvailableHours,
    assessmentTopCareers:
      state.assessment?.recommendedCareers.map((c) => `${c.title} (${c.compatibilityScore}%)`) || [],
    roadmapProgress: state.roadmap
      ? {
          totalMilestones: state.roadmap.milestones.length,
          completedMilestones: state.roadmap.milestones
            .filter((m) => m.status === 'completed')
            .map((m) => m.title),
          currentMilestone: activeMilestone?.title || 'None',
        }
      : null,
    skills: state.skills.map((s) => `${s.skillName}: ${s.status} (${s.proficiencyLevel})`),
    projects: state.projects.map((p) => `${p.projectName} [${p.difficulty}, ${p.status}]`),
    trackedOpportunitiesCount: state.opportunityTracking.length,
    weeklyTasksCompleted:
      state.weeklyPlan?.tasks.filter((t) => t.status === 'completed').length || 0,
    weeklyTasksTotal: state.weeklyPlan?.tasks.length || 0,
  });

  const handleSend = async (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text || sending) return;

    const userMsg: MentorMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };
    addMentorMessage(userMsg);
    if (!customText) setInput('');
    setSending(true);
    setError('');

    try {
      const history = [...state.mentorMessages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const reply = await apiChatWithCareerMentor(text, history, buildSnapshot());

      const assistantMsg: MentorMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: reply.replyMarkdown,
        whyThisMatters: reply.whyThisMatters,
        nextMilestoneHint: reply.nextMilestoneHint,
        suggestedTasks: reply.suggestedTasks,
        proposedGoalChange: reply.proposedGoalChange,
        tasksAddedToPlan: false,
        timestamp: new Date().toISOString(),
      };
      addMentorMessage(assistantMsg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach CareerOS Mentor.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {!avatarFailed ? (
            <img
              src={MENTOR_AVATAR}
              alt="CareerOS Mentor Emblem"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
            />
          ) : (
            <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 shrink-0" />
          )}
          <div>
            <h1 className="text-2xl font-display font-bold text-white">CareerOS Mentor</h1>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Context-aware guidance connected to your profile, roadmap, skills, and projects.
            </p>
          </div>
        </div>

        {state.mentorMessages.length > 0 && (
          <button
            onClick={clearMentorHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs text-[#94A3B8] hover:text-white self-start md:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Chat</span>
          </button>
        )}
      </div>

      {/* Live Student Context Strip */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#94A3B8]">
        <span>
          <strong className="text-white">Goal:</strong> {profile.targetCareer || 'Exploring'}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong className="text-white">Stage:</strong> {profile.educationLevel}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong className="text-white">Active Milestone:</strong>{' '}
          {activeMilestone ? activeMilestone.title : 'Not generated yet'}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong className="text-white">Skills Tracked:</strong> {state.skills.length}
        </span>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            disabled={sending}
            className="px-3 py-1.5 rounded-lg bg-[#101329] border border-white/10 hover:border-[#8B5CF6]/60 text-xs text-[#CBD5E1] hover:text-white transition-colors disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Conversation Thread */}
      <div className="rounded-2xl bg-[#101329] border border-white/[0.08] p-4 sm:p-6 space-y-5 min-h-[380px] max-h-[560px] overflow-y-auto">
        {state.mentorMessages.length === 0 && (
          <div className="py-12 text-center space-y-2 max-w-md mx-auto">
            <p className="text-sm font-medium text-white">
              Ask CareerOS Mentor anything about your next step
            </p>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Try asking what to learn today, how to scope a beginner project, or whether a hackathon fits your current skills.
            </p>
          </div>
        )}

        {state.mentorMessages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-2xl rounded-xl p-4 space-y-3 ${
                  isUser
                    ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white'
                    : 'bg-[#090B18] border border-white/[0.08]'
                }`}
              >
                {isUser ? (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                ) : (
                  <>
                    <MarkdownText content={msg.content} />

                    {(msg.whyThisMatters || msg.nextMilestoneHint) && (
                      <div className="pt-3 border-t border-white/[0.08] space-y-1.5 text-xs">
                        {msg.whyThisMatters && (
                          <p className="text-[#CBD5E1]">
                            <strong className="text-[#22D3EE]">Why this matters: </strong>
                            {msg.whyThisMatters}
                          </p>
                        )}
                        {msg.nextMilestoneHint && (
                          <p className="text-[#94A3B8]">
                            <strong className="text-white">Next milestone: </strong>
                            {msg.nextMilestoneHint}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Actionable Suggested Tasks with One-Click Approval */}
                    {msg.suggestedTasks && msg.suggestedTasks.length > 0 && (
                      <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
                        <p className="text-xs font-semibold text-white">Suggested Action Tasks</p>
                        <div className="space-y-1.5">
                          {msg.suggestedTasks.map((t, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-[#101329] border border-white/[0.06] text-xs flex items-start justify-between gap-3"
                            >
                              <div>
                                <p className="font-medium text-white">{t.title}</p>
                                <p className="text-[#94A3B8]">{t.description}</p>
                              </div>
                              <span className="font-mono tabular-nums text-[#22D3EE] shrink-0">
                                {t.durationMinutes}m
                              </span>
                            </div>
                          ))}
                        </div>

                        {msg.tasksAddedToPlan ? (
                          <div className="inline-flex items-center gap-1.5 text-xs text-[#22C55E]">
                            <Check className="w-4 h-4" />
                            <span>Added to Weekly Planner</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => addMentorTasksToPlan(msg.id, msg.suggestedTasks!)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                          >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span>Add Suggested Tasks to Weekly Planner</span>
                          </button>
                        )}
                      </div>
                    )}

                    {/* Career Pivot Approval Gate */}
                    {msg.proposedGoalChange && (
                      <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-2 text-xs">
                        <p className="font-semibold text-amber-200">
                          Goal Change Proposal: {msg.proposedGoalChange.newCareer}
                        </p>
                        <p className="text-[#CBD5E1]">{msg.proposedGoalChange.reason}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            onClick={() => {
                              selectTargetCareer(msg.proposedGoalChange!.newCareer);
                              navigate('roadmap');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B5CF6] text-white font-semibold"
                          >
                            <Target className="w-3.5 h-3.5" />
                            <span>Approve & Build New Roadmap</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}

        {sending && (
          <div className="flex justify-start">
            <div className="rounded-xl p-4 bg-[#090B18] border border-white/[0.08] flex items-center gap-2.5 text-xs text-[#94A3B8]">
              <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" />
              <span>CareerOS Mentor is reviewing your roadmap and skills...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-between gap-3 text-xs text-red-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button onClick={() => setError('')} className="underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about today's plan, skill priorities, project ideas, or internship readiness..."
          className="flex-1 px-4 py-3 rounded-xl bg-[#101329] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold disabled:opacity-50 whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
};
