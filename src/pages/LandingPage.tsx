import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  FolderKanban,
  Map,
  MessageSquare,
  Play,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

const HERO_IMG = '/src/assets/images/hero_career_companion_1796288482714.jpg';
const STUDENT_IMG = '/src/assets/images/student_journey_visual_1796288485290.jpg';

const SAMPLE_TESTIMONIALS = [
  {
    name: 'Ananya Deshmukh',
    role: 'Class 11 Student · Sample Profile (Demo)',
    org: 'Pune Junior College',
    quote:
      'After Class 10, everyone pushed one standard track. CareerOS mapped my biology and data curiosity into Bioinformatics and laid out subjects and beginner projects without forcing a single exam path.',
  },
  {
    name: 'Karthik Nair',
    role: '2nd-Year B.Tech ECE · Sample Profile (Demo)',
    org: 'Kochi Engineering Institute',
    quote:
      'Before CareerOS, I had twelve open browser tabs and zero finished builds. Turning my target into weekly 45-minute tasks helped me finish two embedded dashboard projects before sophomore break.',
  },
  {
    name: 'Meera Krishnan',
    role: 'Final-Year B.Com · Sample Profile (Demo)',
    org: 'Chennai Commerce College',
    quote:
      'I wanted to move toward Financial Analytics but did not know where Python fit in. The skill-gap checklist and mentor gave me a concrete 6-week plan I could actually follow alongside college exams.',
  },
];

const FAQS = [
  {
    q: 'Who is CareerOS built for?',
    a: 'CareerOS adapts to students across five stages: Class 10 completed students choosing streams, Intermediate (Class 11–12) students exploring degrees, non-engineering undergraduates, engineering students, and final-year internship/placement candidates.',
  },
  {
    q: 'Are AI career recommendations a guaranteed aptitude test?',
    a: 'No. CareerOS provides exploratory guidance based on your stated interests, academic background, and preferences. It explains why options fit and shows alternative pathways rather than diagnosing intelligence or guaranteeing job outcomes.',
  },
  {
    q: 'How does Try Interactive Demo work?',
    a: 'Clicking Try Interactive Demo loads Rahul’s 1st-year engineering profile with a pre-built Software Developer roadmap, projects, skills, and weekly tasks. Demo changes stay isolated so your own student profile is never overwritten.',
  },
  {
    q: 'Where is my profile and progress stored?',
    a: 'Your student profile, assessment results, roadmap milestones, project tasks, and mentor history persist locally in your browser across refreshes, with full data export and one-click deletion available inside My Profile.',
  },
];

export const LandingPage: React.FC = () => {
  const { state, navigate, activateDemoMode } = useCareer();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studentImgFailed, setStudentImgFailed] = useState(false);

  const hasExistingStudent = Boolean(state.profile?.onboardingCompleted && !state.profile.isDemo);

  return (
    <div className="min-h-screen bg-[#090B18] text-[#F8FAFC]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#090B18]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            CareerOS
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]" aria-label="Landing Navigation">
            <a href="#how-it-works" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#stages" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Student Stages
            </a>
            <a href="#stories" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Stories
            </a>
            <a href="#faq" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              FAQ
            </a>
          </nav>

          <div className="shrink-0">
            <button
              onClick={() => navigate(hasExistingStudent ? 'dashboard' : 'onboarding')}
              className="px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              {hasExistingStudent ? 'Open Workspace' : 'Start My Career Journey'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="max-w-[1240px] mx-auto px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#22D3EE] tracking-wide">
              Personal AI Career Companion · Class 10 to Placements
            </p>
            <h1 className="font-display font-bold tracking-tight text-white text-balance leading-[1.08] text-[clamp(2.25rem,4vw,3.75rem)]">
              Your Career Doesn&apos;t Need Guesswork.
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
              Meet your personal AI career companion. Discover your strengths, build your roadmap, learn future-ready skills and turn your ambitions into achievements.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => navigate(hasExistingStudent ? 'dashboard' : 'onboarding')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:opacity-95 text-white text-sm font-semibold transition-opacity whitespace-nowrap shrink-0"
              >
                <span>{hasExistingStudent ? 'Continue My Journey' : 'Start My Career Journey'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                onClick={activateDemoMode}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#101329] hover:bg-[#171B36] border border-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>Try Interactive Demo</span>
              </button>
              <a
                href="#how-it-works"
                className="px-3 py-2 text-sm font-medium text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Explore How It Works
              </a>
            </div>
          </div>

          {/* Visual + Interactive Workspace Preview */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#101329] flex-1 min-h-[360px] flex flex-col justify-between">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMG}
                  alt="Abstract geometric career trajectory pathways"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover"
                />
              ) : (
                <div className="w-full h-56 sm:h-64 bg-gradient-to-br from-[#101329] via-[#1B1D42] to-[#0E2439] flex items-center justify-center">
                  <Compass className="w-12 h-12 text-[#8B5CF6]" />
                </div>
              )}

              {/* Floating Workspace Snapshot */}
              <div className="p-6 space-y-4 bg-[#101329]">
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
                  <div>
                    <p className="text-xs text-[#94A3B8]">Sample Student Trajectory · Engineering Year 1</p>
                    <p className="text-sm font-semibold text-white">Target: Software Developer</p>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#22D3EE]">
                    Milestone 2 of 6
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1">
                    <p className="text-[#94A3B8]">Next Practical Step</p>
                    <p className="text-white font-medium">Ship Student Attendance JS Logic</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#090B18] border border-white/[0.07] space-y-1">
                    <p className="text-[#94A3B8]">Today&apos;s Mentor Plan</p>
                    <p className="text-white font-medium">JavaScript Functions · 25 mins</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability & Metric Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-white/[0.08] py-8">
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl font-bold text-white">14 Questions</p>
            <p className="text-xs text-[#94A3B8]">Multi-dimensional career discovery</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl font-bold text-white">5 Stages</p>
            <p className="text-xs text-[#94A3B8]">Class 10 through final-year placements</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl font-bold text-white">7-Day Plans</p>
            <p className="text-xs text-[#94A3B8]">Time-boxed daily actions tied to milestones</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl font-bold text-white">1 Mentor</p>
            <p className="text-xs text-[#94A3B8]">Context-aware AI tracking real progress</p>
          </div>
        </div>
      </section>

      {/* How CareerOS Works */}
      <section id="how-it-works" className="max-w-[1240px] mx-auto px-6 py-16 border-b border-white/[0.08]">
        <div className="max-w-2xl space-y-3 mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white text-balance">
            Don&apos;t just learn what you can become. Follow how to get there.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            CareerOS connects discovery, roadmaps, skill building, portfolio projects, and weekly accountability into a single unified workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-7 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>01. Career Discovery Engine</span>
              <Compass className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Holistic 14-question analysis instead of single-keyword guesses
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Combines your subjects, work style, problem-solving habits, and educational stage to surface 5 balanced career directions—with compatibility explanations, alternative pathways, and immediate beginner actions.
            </p>
          </div>

          <div className="md:col-span-5 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>02. Adaptive Roadmap</span>
              <Map className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <h3 className="text-lg font-semibold text-white">Stage-aware milestones</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Class 10 students see stream options first; Intermediate students compare degrees; engineering students focus on projects, Git, and internships.
            </p>
          </div>

          <div className="md:col-span-5 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>03. Learning Hub & Project Studio</span>
              <FolderKanban className="w-4 h-4 text-[#22D3EE]" />
            </div>
            <h3 className="text-lg font-semibold text-white">Turn theory into proof</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Spot exact skill gaps, bookmark verified resources, and build scoped portfolio projects with step-by-step build checklists and GitHub link tracking.
            </p>
          </div>

          <div className="md:col-span-7 rounded-xl bg-[#101329] border border-white/[0.08] p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>04. Context-Aware AI Mentor & Weekly Planner</span>
              <MessageSquare className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Daily action plans grounded in your real progress
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Ask CareerOS Mentor what to study today, whether you are ready for an internship, or how to pivot goals. Approve suggested tasks with one click to add them straight into your Monday–Sunday planner.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Across Student Stages */}
      <section id="stages" className="max-w-[1240px] mx-auto px-6 py-16 border-b border-white/[0.08]">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-white/[0.08] bg-[#101329]">
            {!studentImgFailed ? (
              <img
                src={STUDENT_IMG}
                alt="University student studying and building software at desk"
                referrerPolicy="no-referrer"
                onError={() => setStudentImgFailed(true)}
                className="w-full h-full min-h-[300px] object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[300px] bg-[#101329] flex items-center justify-center">
                <BookOpen className="w-10 h-10 text-[#3B82F6]" />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white text-balance">
              Built for every turning point in a student&apos;s journey
            </h2>
            <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {[
                {
                  stage: 'After Class 10',
                  desc: 'Compare Science, Commerce, Arts, and Vocational streams objectively based on real interests rather than peer pressure.',
                },
                {
                  stage: 'Intermediate (Class 11–12)',
                  desc: 'Explore degree pathways and entrance exam options clearly without treating any single exam as the only route.',
                },
                {
                  stage: 'Undergraduate & Engineering',
                  desc: 'Bridge classroom theory with Git, practical projects, hackathons, and structured weekly skill habits.',
                },
                {
                  stage: 'Internship & Placement Prep',
                  desc: 'Diagnose remaining skill gaps, build credible portfolio evidence, and organize opportunity applications.',
                },
              ].map((row) => (
                <div key={row.stage} className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <span className="sm:col-span-4 text-sm font-semibold text-white">{row.stage}</span>
                  <p className="sm:col-span-8 text-sm text-[#94A3B8] leading-relaxed">{row.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sample Student Stories (Clearly Labeled Demo Content) */}
      <section id="stories" className="max-w-[1240px] mx-auto px-6 py-16 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Illustrative Student Scenarios
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Sample student journeys demonstrating how CareerOS adapts across educational stages.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="rounded-xl bg-[#101329] border border-white/[0.08] p-6 flex flex-col justify-between space-y-5"
            >
              <p className="text-sm text-[#CBD5E1] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              <div className="pt-4 border-t border-white/[0.08] space-y-0.5">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-[#94A3B8]">
                  {item.role} · {item.org}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[1240px] mx-auto px-6 py-16 border-b border-white/[0.08]">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Clear answers about AI guidance, privacy, and how CareerOS works.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#94A3B8] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion Block & Quiet Footer */}
      <section className="max-w-[1240px] mx-auto px-6 py-16">
        <div className="rounded-2xl bg-[#101329] border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-display font-bold text-white">
              Ready to turn career confusion into a weekly action plan?
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Start your personalized onboarding in two minutes, or explore Rahul’s interactive workspace right away.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => navigate(hasExistingStudent ? 'dashboard' : 'onboarding')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{hasExistingStudent ? 'Open Dashboard' : 'Start My Career Journey'}</span>
            </button>
            <button
              onClick={activateDemoMode}
              className="px-4 py-3 rounded-lg border border-white/15 text-sm font-medium text-white hover:bg-white/[0.05] transition-colors whitespace-nowrap"
            >
              Try Interactive Demo
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="max-w-[1240px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>CareerOS — Your Future. Your Roadmap. Your AI Mentor.</p>
          <p>Exploratory student career guidance powered by Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
};
