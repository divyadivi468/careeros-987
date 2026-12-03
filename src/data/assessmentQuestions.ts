import { AssessmentQuestion } from '../types/career';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    category: 'Interests',
    prompt: 'When you have two free hours to explore something new, what naturally pulls your attention?',
    options: [
      {
        value: 'build_systems',
        label: 'Building or fixing how software and digital tools work',
        detail: 'Writing logic, automating workflows, or experimenting with apps and code.',
      },
      {
        value: 'analyze_patterns',
        label: 'Investigating data, numbers, and hidden cause-and-effect patterns',
        detail: 'Comparing charts, testing hypotheses, or solving quantitative puzzles.',
      },
      {
        value: 'design_experiences',
        label: 'Crafting visual layouts, products, or human-centered stories',
        detail: 'Sketching interfaces, editing media, or rethinking how people use things.',
      },
      {
        value: 'organize_ventures',
        label: 'Planning initiatives, leading groups, or figuring out how businesses grow',
        detail: 'Coordinating teammates, pricing ideas, or spotting real-world market gaps.',
      },
    ],
  },
  {
    id: 'q2',
    category: 'Strengths',
    prompt: 'In school or college coursework, which kind of assignment feels most rewarding to finish?',
    options: [
      {
        value: 'math_logic',
        label: 'Step-by-step logical derivations, algorithms, or physics problems',
        detail: 'Tasks with clear constraints where rigorous reasoning leads to a solution.',
      },
      {
        value: 'applied_lab',
        label: 'Hands-on lab experiments, prototypes, or practical mini-projects',
        detail: 'Building something tangible and iterating until it works reliably.',
      },
      {
        value: 'research_writing',
        label: 'Deep reading, structured essays, or synthesizing complex topics',
        detail: 'Understanding why things happen and explaining them clearly to others.',
      },
      {
        value: 'presentations_debate',
        label: 'Group presentations, case discussions, or persuading an audience',
        detail: 'Translating ideas into clear narratives and aligning people around a goal.',
      },
    ],
  },
  {
    id: 'q3',
    category: 'Problem Solving',
    prompt: 'Imagine your campus or neighborhood faces a recurring everyday bottleneck. How do you react first?',
    options: [
      {
        value: 'automate_tool',
        label: 'Prototype a lightweight app, script, or tracker to remove manual friction',
        detail: 'Focus on engineering a scalable digital solution.',
      },
      {
        value: 'gather_evidence',
        label: 'Collect observations and metrics first to pinpoint the real root cause',
        detail: 'Diagnose the bottleneck with structured evidence before acting.',
      },
      {
        value: 'redesign_flow',
        label: 'Interview the people affected and simplify the step-by-step experience',
        detail: 'Prioritize usability, clarity, and human behavior.',
      },
      {
        value: 'coordinate_team',
        label: 'Assemble volunteers, assign roles, and set up an operational routine',
        detail: 'Drive execution through people, planning, and accountability.',
      },
    ],
  },
  {
    id: 'q4',
    category: 'Work Style',
    prompt: 'Which daily work rhythm helps you do your highest-quality thinking?',
    options: [
      {
        value: 'deep_solo',
        label: 'Long uninterrupted blocks working independently with occasional reviews',
        detail: 'Deep concentration on hard technical or analytical problems.',
      },
      {
        value: 'pair_collab',
        label: 'Small collaborative sprints pairing closely with 2–4 peers',
        detail: 'Frequent feedback, shared whiteboarding, and rapid iteration.',
      },
      {
        value: 'cross_functional',
        label: 'Coordinating across diverse specialists—tech, design, and operations',
        detail: 'Bridging communication gaps and keeping everyone aligned.',
      },
      {
        value: 'field_dynamic',
        label: 'Dynamic environments interacting directly with users, clients, or communities',
        detail: 'High variety, active conversation, and real-world immediacy.',
      },
    ],
  },
  {
    id: 'q5',
    category: 'Interests',
    prompt: 'Which domain problem would you be proud to spend the next 3 years learning deeply about?',
    options: [
      {
        value: 'software_ai',
        label: 'Software systems, cloud infrastructure, or applied AI tools',
        detail: 'Creating reliable digital products used by thousands of people.',
      },
      {
        value: 'science_health',
        label: 'Healthcare innovation, biotechnology, climate, or pure sciences',
        detail: 'Advancing human wellbeing, diagnostics, or sustainability.',
      },
      {
        value: 'finance_econ',
        label: 'Financial markets, economic policy, fintech, or business analytics',
        detail: 'Understanding capital flows, risk, and strategic decision-making.',
      },
      {
        value: 'media_design',
        label: 'Interactive product design, digital storytelling, or creative technology',
        detail: 'Blending aesthetics, psychology, and modern digital craft.',
      },
    ],
  },
  {
    id: 'q6',
    category: 'Strengths',
    prompt: 'How do you handle a topic that initially feels confusing or intimidating?',
    options: [
      {
        value: 'break_modular',
        label: 'Break it into smaller sub-problems and test each piece with examples',
        detail: 'Bottom-up experimentation until the mental model clicks.',
      },
      {
        value: 'theory_first',
        label: 'Read the underlying theory and fundamentals carefully before trying it',
        detail: 'Top-down conceptual clarity before practical application.',
      },
      {
        value: 'visual_diagram',
        label: 'Sketch flowcharts, mind maps, or analogies to see the big picture',
        detail: 'Spatial and visual synthesis of how parts connect.',
      },
      {
        value: 'peer_discuss',
        label: 'Discuss it with a mentor or study group and teach it back out loud',
        detail: 'Social learning and iterative questioning.',
      },
    ],
  },
  {
    id: 'q7',
    category: 'Future Outlook',
    prompt: 'What matters most to you when evaluating a potential career path over the next 5 years?',
    options: [
      {
        value: 'craft_mastery',
        label: 'Continuous technical mastery and solving genuinely hard problems',
        detail: 'Becoming deeply skilled in a respected craft.',
      },
      {
        value: 'visible_impact',
        label: 'Seeing measurable social, educational, or environmental impact',
        detail: 'Knowing your work directly improves lives or communities.',
      },
      {
        value: 'growth_leadership',
        label: 'Fast career mobility, ownership, and leadership opportunities',
        detail: 'Stepping up to guide strategy, products, or teams.',
      },
      {
        value: 'stability_clarity',
        label: 'Clear progression milestones, structured roles, and reliable demand',
        detail: 'Predictable growth with strong foundational credentials.',
      },
    ],
  },
  {
    id: 'q8',
    category: 'Problem Solving',
    prompt: 'If you joined a 4-person hackathon team tomorrow, which responsibility would you claim first?',
    options: [
      {
        value: 'core_logic',
        label: 'Writing the core backend logic, APIs, or data processing pipeline',
        detail: 'Making sure the engine underneath works accurately and fast.',
      },
      {
        value: 'frontend_ux',
        label: 'Designing the user interface, layout clarity, and interactive experience',
        detail: 'Turning complex capability into something intuitive to use.',
      },
      {
        value: 'data_insights',
        label: 'Modeling the dataset, validating metrics, or building evaluation benchmarks',
        detail: 'Proving the solution works with real numbers.',
      },
      {
        value: 'product_pitch',
        label: 'Defining the problem scope, user story, and final live presentation',
        detail: 'Ensuring the team builds what users actually need.',
      },
    ],
  },
  {
    id: 'q9',
    category: 'Work Style',
    prompt: 'How comfortable are you with ambiguity when instructions are open-ended?',
    options: [
      {
        value: 'love_open',
        label: 'Energized—I enjoy defining my own structure and exploring multiple options',
        detail: 'Thrives in research, startups, and creative product work.',
      },
      {
        value: 'structured_flex',
        label: 'Comfortable if I can turn ambiguity into a checklist of milestones',
        detail: 'Balances exploration with clear execution plans.',
      },
      {
        value: 'prefer_specs',
        label: 'Prefer well-defined requirements, rubrics, and clear success criteria',
        detail: 'Excels at precision engineering, compliance, or structured analysis.',
      },
      {
        value: 'mentor_guided',
        label: 'Best when I can brainstorm early direction with experienced mentors first',
        detail: 'Values alignment before committing effort.',
      },
    ],
  },
  {
    id: 'q10',
    category: 'Interests',
    prompt: 'Which type of output gives you the strongest sense of accomplishment?',
    options: [
      {
        value: 'working_software',
        label: 'A working application, tool, or hardware prototype people can actually use',
        detail: 'Tangible execution and functional reliability.',
      },
      {
        value: 'insight_report',
        label: 'A compelling analysis or model that changes an important decision',
        detail: 'Evidence-backed clarity in uncertain situations.',
      },
      {
        value: 'polished_design',
        label: 'A cohesive product experience, visual identity, or interactive story',
        detail: 'Craftsmanship, empathy, and communication.',
      },
      {
        value: 'launched_initiative',
        label: 'A successful event, community project, or launched student venture',
        detail: 'Mobilizing people and resources toward a shared outcome.',
      },
    ],
  },
  {
    id: 'q11',
    category: 'Strengths',
    prompt: 'Where do peers or teachers most often ask for your help?',
    options: [
      {
        value: 'debugging_tech',
        label: 'Debugging tricky code, formulas, or technical setups',
        detail: 'Patient troubleshooting and systematic diagnostics.',
      },
      {
        value: 'explaining_concepts',
        label: 'Explaining difficult concepts simply so others finally understand',
        detail: 'Communication clarity and structured synthesis.',
      },
      {
        value: 'organizing_work',
        label: 'Organizing messy projects, timelines, and dividing responsibilities',
        detail: 'Operational clarity and dependable follow-through.',
      },
      {
        value: 'creative_ideas',
        label: 'Brainstorming fresh angles, visuals, or original ways to present ideas',
        detail: 'Divergent thinking and aesthetic judgment.',
      },
    ],
  },
  {
    id: 'q12',
    category: 'Future Outlook',
    prompt: 'How do you feel about continuous learning after formal degrees?',
    options: [
      {
        value: 'fast_evolving',
        label: 'Excited by fast-changing fields where tools evolve every year',
        detail: 'Software engineering, AI, product design, digital growth.',
      },
      {
        value: 'deep_research',
        label: 'Motivated by deep specialization, graduate study, or scientific rigor',
        detail: 'Research, data science, specialized engineering, healthcare.',
      },
      {
        value: 'applied_business',
        label: 'Interested in learning across industries, strategy, and real-world casework',
        detail: 'Product management, consulting, finance, entrepreneurship.',
      },
      {
        value: 'steady_craft',
        label: 'Prefer building timeless core principles over chasing every new trend',
        detail: 'Core engineering, civil/mechanical systems, teaching, finance fundamentals.',
      },
    ],
  },
  {
    id: 'q13',
    category: 'Problem Solving',
    prompt: 'When learning a new skill on your own, what keeps you consistent past Week 2?',
    options: [
      {
        value: 'mini_projects',
        label: 'Applying every concept immediately inside a small real-world project',
        detail: 'Project-driven learning over passive video watching.',
      },
      {
        value: 'challenges_contests',
        label: 'Daily problem sets, coding challenges, or friendly competitions',
        detail: 'Measurable streaks and progressive difficulty.',
      },
      {
        value: 'structured_curriculum',
        label: 'A clear week-by-week syllabus with milestones and checkpoints',
        detail: 'Predictable pacing and visible completion progress.',
      },
      {
        value: 'community_accountability',
        label: 'Study buddies, workshops, or mentorship feedback loops',
        detail: 'Shared momentum and external perspective.',
      },
    ],
  },
  {
    id: 'q14',
    category: 'Future Outlook',
    prompt: 'Looking at your current educational stage, what is your primary focus for the next 6 months?',
    options: [
      {
        value: 'explore_streams',
        label: 'Exploring career possibilities to choose the right subjects or degree',
        detail: 'Building breadth before locking into a specialization.',
      },
      {
        value: 'build_foundations',
        label: 'Mastering core fundamentals and completing 2–3 beginner projects',
        detail: 'Turning classroom theory into practical confidence.',
      },
      {
        value: 'internship_ready',
        label: 'Building standout portfolio projects and applying for internships',
        detail: 'Bridging academic skills with real-world industry expectations.',
      },
      {
        value: 'placement_excellence',
        label: 'Sharpening interview problem-solving, system thinking, and domain depth',
        detail: 'Preparing to perform strongly in technical or role assessments.',
      },
    ],
  },
];
