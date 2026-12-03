import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderKanban,
  Loader2,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { apiGenerateProjectIdeas } from '../services/aiClient';
import { StudentProject } from '../types/career';

export const ProjectStudioPage: React.FC = () => {
  const {
    state,
    navigate,
    addProjects,
    updateProjectStatus,
    toggleProjectTask,
    updateProjectDetails,
  } = useCareer();

  const profile = state.profile;
  const targetCareer = profile?.targetCareer || 'Software Developer';

  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [availableTime, setAvailableTime] = useState('2 weeks');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_progress' | 'saved' | 'completed'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!profile) return null;

  const handleGenerateProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiGenerateProjectIdeas(
        profile,
        targetCareer,
        state.skills.filter((s) => s.status !== 'gap').map((s) => s.skillName),
        difficulty,
        availableTime
      );
      addProjects(res.projects);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate project ideas.');
    } finally {
      setLoading(false);
    }
  };

  const isSafeHttpsUrl = (url: string) => {
    if (!url.trim()) return true;
    try {
      const u = new URL(url.trim());
      return u.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const filteredProjects =
    statusFilter === 'all' ? state.projects : state.projects.filter((p) => p.status === statusFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">AI Project Studio</h1>
          <p className="text-sm text-[#94A3B8]">
            Build practical portfolio projects calibrated to {targetCareer} and your current skills.
          </p>
        </div>
      </div>

      {/* Generator Controls */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
        <div className="grid sm:grid-cols-3 gap-4 items-end">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Difficulty Level</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Available Timeframe</span>
            <select
              value={availableTime}
              onChange={(e) => setAvailableTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            >
              <option value="1 weekend">1 weekend</option>
              <option value="2 weeks">2 weeks</option>
              <option value="4–6 weeks">4–6 weeks</option>
            </select>
          </label>

          <button
            onClick={handleGenerateProjects}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-semibold disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Generating Projects...' : 'Generate Project Ideas'}</span>
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#101329] border border-white/[0.08]">
        {(
          [
            { id: 'all', label: `All (${state.projects.length})` },
            { id: 'in_progress', label: 'In Progress' },
            { id: 'saved', label: 'Saved' },
            { id: 'completed', label: 'Completed' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              statusFilter === tab.id ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-8 text-center space-y-3">
          <FolderKanban className="w-8 h-8 text-[#8B5CF6] mx-auto" />
          <p className="text-sm text-[#CBD5E1]">No projects in this view yet.</p>
          <p className="text-xs text-[#94A3B8]">
            Use the generator above to create practical project specs tailored to your skills.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => {
            const doneCount = proj.tasks.filter((t) => t.completed).length;
            const validGit = isSafeHttpsUrl(proj.githubUrl);

            return (
              <article
                key={proj.id}
                className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-[#94A3B8]">
                        {proj.difficulty} · {proj.estimatedDuration} · {proj.technologies.join(' / ')}
                      </p>
                      <h2 className="text-xl font-display font-bold text-white">{proj.projectName}</h2>
                    </div>

                    <select
                      value={proj.status}
                      aria-label={`Status for ${proj.projectName}`}
                      onChange={(e) =>
                        updateProjectStatus(proj.id, e.target.value as StudentProject['status'])
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-[#090B18] border border-white/15 text-xs font-medium text-white shrink-0"
                    >
                      <option value="saved">Saved</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1 text-xs">
                    <p className="font-medium text-[#22D3EE]">Problem Statement</p>
                    <p className="text-[#CBD5E1] leading-relaxed">{proj.problemStatement}</p>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{proj.description}</p>

                  <div className="text-xs text-[#94A3B8] space-y-1">
                    <p>
                      <span className="text-white font-medium">Skills Gained: </span>
                      {proj.skillsGained.join(' · ')}
                    </p>
                    <p>
                      <span className="text-white font-medium">Objectives: </span>
                      {proj.learningObjectives.join(' · ')}
                    </p>
                  </div>

                  {/* Build Stages Checklist */}
                  <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">Build Checklist</span>
                      <span className="font-mono tabular-nums text-[#22D3EE]">
                        {doneCount}/{proj.tasks.length} steps
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {proj.tasks.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => toggleProjectTask(proj.id, t.id)}
                          className="w-full text-left flex items-center gap-2.5 text-xs sm:text-sm py-1 text-[#CBD5E1] hover:text-white"
                        >
                          {t.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#94A3B8] shrink-0" />
                          )}
                          <span className={t.completed ? 'line-through text-[#94A3B8]' : ''}>{t.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* GitHub URL & Mentor Guidance */}
                <div className="pt-4 border-t border-white/[0.08] space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs text-[#94A3B8] block">
                      GitHub Repository URL (stored locally for your portfolio)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={proj.githubUrl}
                        onChange={(e) => updateProjectDetails(proj.id, { githubUrl: e.target.value })}
                        placeholder="https://github.com/username/project-repo"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-[#090B18] border border-white/15 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                      />
                      {proj.githubUrl.trim() && validGit && (
                        <a
                          href={proj.githubUrl.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-white/15 text-[#22D3EE] hover:bg-white/[0.05]"
                          aria-label="Open repository link"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    {!validGit && (
                      <p className="text-[11px] text-amber-300">Please enter a valid https:// repository URL.</p>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      sessionStorage.setItem(
                        'careeros_mentor_prefill',
                        `I need step-by-step implementation guidance for my project "${proj.projectName}" using ${proj.technologies.join(', ')}. What should I build first?`
                      );
                      navigate('mentor');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#090B18] hover:border-[#8B5CF6]/60 text-xs font-medium text-white transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>Ask AI Mentor for Implementation Guidance</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
