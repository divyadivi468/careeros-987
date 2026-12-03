import React, { useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Info, Search } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { SAMPLE_OPPORTUNITIES } from '../data/opportunitiesData';
import { ApplicationStatus, EducationLevel, OpportunityCategory } from '../types/career';

const CATEGORIES: ('All' | OpportunityCategory)[] = [
  'All',
  'Hackathon',
  'Coding Competition',
  'Internship',
  'Scholarship',
  'Fellowship',
  'Workshop',
  'Webinar',
  'Live Project',
];

export const OpportunitiesPage: React.FC = () => {
  const { state, toggleOpportunityBookmark, setOpportunityStatus } = useCareer();
  const profile = state.profile;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | OpportunityCategory>('All');
  const [mode, setMode] = useState<'All' | 'Online' | 'Offline' | 'Hybrid'>('All');
  const [eduFilter, setEduFilter] = useState<'All' | EducationLevel>(
    profile?.educationLevel || 'All'
  );
  const [trackedOnly, setTrackedOnly] = useState(false);

  const trackingMap = useMemo(() => {
    const map = new Map<string, ApplicationStatus>();
    state.opportunityTracking.forEach((t) => map.set(t.opportunityId, t.status));
    return map;
  }, [state.opportunityTracking]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_OPPORTUNITIES.filter((opp) => {
      if (category !== 'All' && opp.category !== category) return false;
      if (mode !== 'All' && opp.mode !== mode) return false;
      if (eduFilter !== 'All' && !opp.educationLevels.includes(eduFilter)) return false;
      if (trackedOnly && !trackingMap.has(opp.id)) return false;
      if (q) {
        const hay = `${opp.name} ${opp.description} ${opp.organiser} ${opp.requiredSkills.join(' ')} ${opp.eligibility}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, category, mode, eduFilter, trackedOnly, trackingMap]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Opportunity Discovery
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Explore hackathons, internships, scholarships, fellowships, and open-source programs.
          </p>
        </div>

        <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
          {state.opportunityTracking.length} bookmarked / tracked
        </span>
      </div>

      {/* Sample Data Transparency Banner */}
      <div className="rounded-xl bg-[#101329] border border-[#22D3EE]/25 p-4 flex items-start gap-3 text-xs text-[#CBD5E1]">
        <Info className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Sample Directory Notice:</strong> Because no live external opportunity feed API is attached, these entries represent curated demonstration listings pointing to official program portals. Always verify live dates and eligibility on the official website before applying.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-5 space-y-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="relative block sm:col-span-2">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by skill, organiser, or keyword..."
              className="w-full pl-10 pr-3.5 py-2 rounded-lg bg-[#090B18] border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            />
          </label>

          <select
            value={eduFilter}
            aria-label="Filter by education level"
            onChange={(e) => setEduFilter(e.target.value as 'All' | EducationLevel)}
            className="px-3 py-2 rounded-lg bg-[#090B18] border border-white/15 text-xs text-white"
          >
            <option value="All">All Education Levels</option>
            <option value="Class 10 Completed">Class 10 Completed</option>
            <option value="Intermediate / Class 11-12">Intermediate / Class 11-12</option>
            <option value="Undergraduate (Non-Engineering)">Undergraduate (Non-Engineering)</option>
            <option value="Engineering Student">Engineering Student</option>
            <option value="Internship & Placement Prep">Internship & Placement Prep</option>
          </select>

          <div className="flex items-center gap-2">
            <select
              value={mode}
              aria-label="Filter by mode"
              onChange={(e) => setMode(e.target.value as 'All' | 'Online' | 'Offline' | 'Hybrid')}
              className="flex-1 px-3 py-2 rounded-lg bg-[#090B18] border border-white/15 text-xs text-white"
            >
              <option value="All">All Modes</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Offline">Offline</option>
            </select>

            <button
              onClick={() => setTrackedOnly((t) => !t)}
              className={`px-3 py-2 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                trackedOnly
                  ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]'
                  : 'border-white/15 bg-[#090B18] text-[#94A3B8] hover:text-white'
              }`}
            >
              Saved Only
            </button>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-[#8B5CF6] text-white'
                  : 'bg-[#090B18] border border-white/10 text-[#94A3B8] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-[#101329] border border-white/[0.08] p-8 text-center space-y-3">
          <p className="text-sm text-[#CBD5E1]">No opportunities matched your current filters.</p>
          <button
            onClick={() => {
              setQuery('');
              setCategory('All');
              setMode('All');
              setEduFilter('All');
              setTrackedOnly(false);
            }}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((opp) => {
            const trackStatus = trackingMap.get(opp.id);
            const isBookmarked = Boolean(trackStatus);

            return (
              <article
                key={opp.id}
                className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-[#22D3EE]">
                        {opp.category} · {opp.mode} · {opp.location}
                      </p>
                      <h2 className="text-lg font-display font-bold text-white">{opp.name}</h2>
                    </div>

                    <button
                      onClick={() => toggleOpportunityBookmark(opp.id)}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark opportunity'}
                      className={`p-2 rounded-lg border transition-colors shrink-0 ${
                        isBookmarked
                          ? 'border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#22D3EE]'
                          : 'border-white/15 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{opp.description}</p>

                  <div className="space-y-1.5 text-xs text-[#94A3B8] pt-2 border-t border-white/[0.08]">
                    <p>
                      <span className="text-white font-medium">Organiser: </span>
                      {opp.organiser}
                    </p>
                    <p>
                      <span className="text-white font-medium">Eligibility: </span>
                      {opp.eligibility}
                    </p>
                    <p>
                      <span className="text-white font-medium">Skills: </span>
                      {opp.requiredSkills.join(' · ')}
                    </p>
                    <p>
                      <span className="text-white font-medium">Schedule Note: </span>
                      {opp.deadline}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#94A3B8]">Status:</span>
                    <select
                      value={trackStatus || ''}
                      aria-label={`Application tracking for ${opp.name}`}
                      onChange={(e) =>
                        setOpportunityStatus(
                          opp.id,
                          (e.target.value || null) as ApplicationStatus | null
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-[#090B18] border border-white/15 text-xs text-white"
                    >
                      <option value="">Not Saved</option>
                      <option value="bookmarked">Bookmarked</option>
                      <option value="preparing">Preparing</option>
                      <option value="applied">Applied</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <a
                    href={opp.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-medium text-white transition-colors whitespace-nowrap"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#22D3EE]" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
