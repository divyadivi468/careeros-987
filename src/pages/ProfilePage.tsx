import React, { useState } from 'react';
import { CheckCircle2, Download, ShieldAlert, Trash2 } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { EducationLevel } from '../types/career';

export const ProfilePage: React.FC = () => {
  const { state, isDemoMode, updateProfile, deleteAllStudentData, exitDemoMode } = useCareer();
  const profile = state.profile;

  const [name, setName] = useState(profile?.name || '');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    profile?.educationLevel || 'Engineering Student'
  );
  const [classOrYear, setClassOrYear] = useState(profile?.classOrYear || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [stream, setStream] = useState(profile?.stream || '');
  const [targetCareer, setTargetCareer] = useState(profile?.targetCareer || '');
  const [careerGoals, setCareerGoals] = useState(profile?.aspirations.careerGoals || '');
  const [weeklyAvailableHours, setWeeklyAvailableHours] = useState(
    profile?.weeklyAvailableHours || 8
  );
  const [savedBanner, setSavedBanner] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  if (!profile) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || profile.name,
      educationLevel,
      classOrYear: classOrYear.trim(),
      location: location.trim(),
      stream: stream.trim(),
      targetCareer: targetCareer.trim() || null,
      weeklyAvailableHours,
      aspirations: {
        ...profile.aspirations,
        careerGoals: careerGoals.trim(),
      },
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleExportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `careeros-${profile.name.toLowerCase().replace(/\s+/g, '-')}-backup.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
          My Profile & Privacy
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Update your educational details, career focus, or export and delete your stored data.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-5"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Education Level</span>
            <select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
            >
              <option value="Class 10 Completed">Class 10 Completed</option>
              <option value="Intermediate / Class 11-12">Intermediate / Class 11-12</option>
              <option value="Undergraduate (Non-Engineering)">Undergraduate (Non-Engineering)</option>
              <option value="Engineering Student">Engineering Student</option>
              <option value="Internship & Placement Prep">Internship & Placement Prep</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Class or College Year</span>
            <input
              type="text"
              value={classOrYear}
              onChange={(e) => setClassOrYear(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Location</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Stream / Major</span>
            <input
              type="text"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Active Target Career</span>
            <input
              type="text"
              value={targetCareer}
              onChange={(e) => setTargetCareer(e.target.value)}
              placeholder="e.g., Software Developer"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#CBD5E1]">Career Goals</span>
          <textarea
            rows={2}
            value={careerGoals}
            onChange={(e) => setCareerGoals(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B18] border border-white/15 text-sm text-white"
          />
        </label>

        <label className="block space-y-1.5 max-w-sm">
          <span className="text-xs font-medium text-[#CBD5E1]">
            Weekly Study Hours ({weeklyAvailableHours} hrs/week)
          </span>
          <input
            type="range"
            min={3}
            max={25}
            value={weeklyAvailableHours}
            onChange={(e) => setWeeklyAvailableHours(Number(e.target.value))}
            className="w-full accent-[#8B5CF6]"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/[0.08]">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors"
          >
            Save Profile Changes
          </button>

          {savedBanner && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#22C55E]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Saved to browser storage</span>
            </span>
          )}
        </div>
      </form>

      {/* Data Privacy & Control */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
        <h2 className="text-base font-semibold text-white">Data Control & Local Persistence</h2>
        <p className="text-xs text-[#94A3B8] leading-relaxed">
          {isDemoMode
            ? 'You are currently using Demonstration Mode (Rahul). Demo edits remain isolated from personal student accounts.'
            : 'Your profile, assessments, roadmaps, skills, projects, and mentor conversations persist locally in your browser without third-party tracking.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleExportData}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-white hover:bg-white/[0.05]"
          >
            <Download className="w-4 h-4 text-[#22D3EE]" />
            <span>Export My Data (JSON)</span>
          </button>

          {isDemoMode && (
            <button
              type="button"
              onClick={exitDemoMode}
              className="px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#CBD5E1] hover:text-white"
            >
              Exit Demo Mode
            </button>
          )}

          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-500/40 bg-red-500/10 text-xs font-medium text-red-200 hover:bg-red-500/20"
          >
            <Trash2 className="w-4 h-4" />
            <span>{isDemoMode ? 'Reset Demo Data' : 'Delete All My Data'}</span>
          </button>
        </div>

        {confirmDeleteOpen && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-red-200">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <p>
                This permanently clears all stored profile, assessment, roadmap, project, and mentor history in the active mode. Continue?
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmDeleteOpen(false);
                  deleteAllStudentData();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                className="px-3.5 py-1.5 rounded-lg border border-white/15 text-xs text-[#CBD5E1]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
