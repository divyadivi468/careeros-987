import { CareerOSState } from '../types/career';

export function createDemoRahulState(): CareerOSState {
  const now = new Date().toISOString();
  const weekStart = getMondayIso();

  return {
    profile: {
      id: 'demo-rahul-001',
      name: 'Rahul',
      ageRange: '18–19',
      educationLevel: 'Engineering Student',
      classOrYear: '1st Year B.Tech (Computer Science)',
      location: 'Bengaluru, India',
      preferredLanguage: 'English',
      stream: 'Computer Science & Engineering',
      subjects: ['Mathematics', 'Programming in Python', 'Engineering Physics', 'Digital Logic'],
      academicInterests: ['Algorithms', 'Software Systems', 'Discrete Mathematics'],
      strongSubjects: ['Mathematics', 'Logical Problem Solving'],
      improvementAreas: ['Web Architecture', 'Git Collaboration', 'Data Structures'],
      interests: ['Technology', 'Mathematics', 'Problem Solving', 'Engineering'],
      preferences: {
        workMode: 'Balanced',
        learningMode: 'Practical / Hands-on',
        taskMode: 'Analytical',
        workEnvironment: 'Collaborative product engineering team',
        preferredStudyStyle: 'Build small projects alongside structured exercises',
      },
      aspirations: {
        dreamCareer: 'Software Developer',
        industries: ['Developer Tools', 'EdTech', 'FinTech'],
        careerGoals: 'Build real-world web and backend projects and secure a summer software internship by second year.',
      },
      challenges: [
        "Don't know which skills to prioritize next",
        'Need structured project guidance',
        'Need internship preparation roadmap',
      ],
      targetCareer: 'Software Developer',
      weeklyAvailableHours: 10,
      onboardingCompleted: true,
      isDemo: true,
      createdAt: now,
      updatedAt: now,
    },
    assessment: {
      id: 'demo-assess-001',
      studentId: 'demo-rahul-001',
      answers: [
        {
          questionId: 'q1',
          questionPrompt: 'When you have two free hours to explore something new, what naturally pulls your attention?',
          selectedValue: 'build_systems',
          selectedLabel: 'Building or fixing how software and digital tools work',
        },
        {
          questionId: 'q2',
          questionPrompt: 'In school or college coursework, which kind of assignment feels most rewarding to finish?',
          selectedValue: 'math_logic',
          selectedLabel: 'Step-by-step logical derivations, algorithms, or physics problems',
        },
      ],
      analysisSummary:
        'Demonstration Profile Analysis: Rahul combines strong mathematical reasoning with hands-on curiosity for building software tools. As a first-year engineering student, his fastest lever is transitioning from isolated syntax practice into full-stack web fundamentals and Git workflows.',
      topStrengths: [
        'Analytical & Mathematical Reasoning',
        'Hands-on Debugging Persistence',
        'Foundational Python & HTML Literacy',
      ],
      disclaimer:
        'Demonstration data: AI recommendations provide exploratory guidance tailored to stated interests and are not a formal aptitude diagnosis or guarantee of employment.',
      recommendedCareers: [
        {
          id: 'demo-rec-1',
          title: 'Software Developer',
          compatibilityScore: 93,
          reason:
            'Matches your preference for logical problem solving, building functional tools, and applying mathematics to software design.',
          interestCompatibility: 'High alignment across Technology, Engineering, and Analytical Problem Solving.',
          educationPath: 'B.Tech CS/IT or equivalent structured computing pathway with portfolio projects and internships.',
          requiredSkills: ['Programming Fundamentals', 'Data Structures', 'JavaScript & Web', 'Git & GitHub', 'SQL'],
          industries: ['SaaS & Cloud', 'FinTech', 'EdTech', 'Enterprise Software'],
          beginnerActions: [
            'Master JavaScript DOM manipulation alongside HTML/CSS',
            'Version-control your beginner projects on GitHub',
            'Solve 3 array and string problems weekly',
          ],
          alternativePathways: ['Backend Systems Engineer', 'Full-Stack Product Developer', 'Open-Source Contributor'],
        },
        {
          id: 'demo-rec-2',
          title: 'Data Analyst / Data Engineer',
          compatibilityScore: 86,
          reason:
            'Builds directly on your mathematics strength and Python foundation while emphasizing structured reasoning over data.',
          interestCompatibility: 'Strong overlap between Mathematics, Technology, and structured investigation.',
          educationPath: 'Undergraduate STEM coursework paired with SQL, statistics, and exploratory data projects.',
          requiredSkills: ['Python (Pandas)', 'SQL', 'Probability & Statistics', 'Data Visualization'],
          industries: ['E-Commerce', 'Healthcare Analytics', 'Financial Services'],
          beginnerActions: [
            'Query sample datasets using SQL',
            'Analyze a public dataset in a Jupyter notebook',
          ],
          alternativePathways: ['Business Intelligence Analyst', 'Machine Learning Engineer'],
        },
        {
          id: 'demo-rec-3',
          title: 'Cloud & DevOps Associate',
          compatibilityScore: 79,
          reason: 'Appeals to systematic thinking about how software runs reliably at scale.',
          interestCompatibility: 'Aligns with systems engineering and automation.',
          educationPath: 'CS fundamentals plus Linux, networking, and containerization labs.',
          requiredSkills: ['Linux CLI', 'Networking Basics', 'Git', 'Automation Scripting'],
          industries: ['Cloud Infrastructure', 'SaaS Platforms'],
          beginnerActions: ['Learn essential Linux shell commands', 'Deploy a static web app using CI/CD'],
          alternativePathways: ['Site Reliability Engineer', 'Platform Developer'],
        },
      ],
      completedAt: now,
    },
    interestAnalysis: {
      summary:
        'Rahul thrives when turning mathematical logic into working software prototypes, preferring structured step-by-step projects over passive reading.',
      dominantThemes: ['Software Craft', 'Quantitative Logic', 'Practical Prototyping'],
      workingStyleInsight: 'Balances solo deep-focus coding with collaborative hackathon sprints.',
      recommendedExplorationFocus: ['Interactive Web Fundamentals', 'Version Control', 'Data Structures'],
    },
    savedCareerTitles: ['Software Developer', 'Data Analyst / Data Engineer'],
    roadmap: {
      id: 'demo-roadmap-001',
      studentId: 'demo-rahul-001',
      targetCareer: 'Software Developer',
      educationStageNote:
        'Tailored for a 1st-year engineering student: prioritizes core programming fluency, practical Git habits, interactive web projects, and early hackathon exposure before placement prep.',
      alternativePathways: [
        'Backend API Specialization (Node.js / Python FastAPI)',
        'Open-Source Fellowship Track (GSoC / GSSoC)',
        'Competitive Problem Solving + Product Internships',
      ],
      milestones: [
        {
          id: 'demo-ms-1',
          order: 1,
          title: 'Computer & Programming Fundamentals',
          description:
            'Solidify variables, control flow, functions, modular code, and how browsers/OS execute programs.',
          whyItMatters: 'Strong mental models prevent syntax confusion when switching between Python, JavaScript, or C++.',
          skillsRequired: ['Python Basics', 'Problem Decomposition', 'Debugging'],
          estimatedDuration: 'Completed (3 weeks)',
          learningResources: [
            { title: 'CS50x Lecture Notes & Labs', provider: 'Harvard CS50', url: 'https://cs50.harvard.edu/x/' },
            { title: 'Official Python Tutorial', provider: 'Python.org', url: 'https://docs.python.org/3/tutorial/' },
          ],
          practicalTasks: [
            { id: 'dmt-1', title: 'Build a CLI study timer and unit converter in Python', completed: true },
            { id: 'dmt-2', title: 'Write clean reusable functions with edge-case checks', completed: true },
          ],
          targetDate: addDaysIso(-7),
          status: 'completed',
        },
        {
          id: 'demo-ms-2',
          order: 2,
          title: 'HTML, CSS & Interactive JavaScript',
          description:
            'Move from static HTML pages to responsive layouts and DOM-driven web applications using vanilla JavaScript.',
          whyItMatters: 'Lets you ship visual projects people can actually interact with in a browser—critical for first internships.',
          skillsRequired: ['HTML5', 'Modern CSS / Flexbox', 'JavaScript ES6+'],
          estimatedDuration: '4 weeks',
          learningResources: [
            { title: 'MDN Learn Web Development', provider: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
            { title: 'Responsive Web Design & JS Algorithms', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/' },
          ],
          practicalTasks: [
            { id: 'dmt-3', title: 'Complete JavaScript functions and array exercises', completed: true },
            { id: 'dmt-4', title: 'Build attendance summary filters in Student Attendance App', completed: false },
            { id: 'dmt-5', title: 'Persist form entries in browser localStorage', completed: false },
          ],
          targetDate: addDaysIso(21),
          status: 'in_progress',
        },
        {
          id: 'demo-ms-3',
          order: 3,
          title: 'Git, GitHub & Collaborative Workflows',
          description:
            'Learn branching, commits, pull requests, README documentation, and clean repository organization.',
          whyItMatters: 'Every engineering team and hackathon requires version control; recruiters inspect your GitHub commit clarity.',
          skillsRequired: ['Git CLI', 'GitHub Pull Requests', 'Markdown Docs'],
          estimatedDuration: '2 weeks',
          learningResources: [
            { title: 'Pro Git Reference', provider: 'Git SCM', url: 'https://git-scm.com/doc' },
          ],
          practicalTasks: [
            { id: 'dmt-6', title: 'Publish Student Attendance Management System with clear README', completed: false },
            { id: 'dmt-7', title: 'Practice resolving a merge conflict on a test branch', completed: false },
          ],
          targetDate: addDaysIso(35),
          status: 'upcoming',
        },
        {
          id: 'demo-ms-4',
          order: 4,
          title: 'Data Structures & Problem Solving',
          description:
            'Master arrays, hash maps, stacks, queues, recursion, and time/space complexity analysis alongside college coursework.',
          whyItMatters: 'Builds algorithmic confidence for coding contests and technical internship screening rounds.',
          skillsRequired: ['Time Complexity', 'Arrays & Hash Maps', 'Recursion'],
          estimatedDuration: '6 weeks',
          learningResources: [
            { title: 'DSA Foundations Guide', provider: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/data-structures/' },
            { title: 'Computer Science Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/computer-science' },
          ],
          practicalTasks: [
            { id: 'dmt-8', title: 'Solve 25 foundational array, string, and hash map problems', completed: false },
            { id: 'dmt-9', title: 'Document time complexity notes for each pattern', completed: false },
          ],
          targetDate: addDaysIso(77),
          status: 'upcoming',
        },
        {
          id: 'demo-ms-5',
          order: 5,
          title: 'Full-Stack Web & Database Integration',
          description:
            'Connect a React frontend to a REST API backend and relational/NoSQL database with proper validation.',
          whyItMatters: 'Bridges toy frontend demos to production-style multi-user applications.',
          skillsRequired: ['React', 'REST APIs', 'SQL / Database Modeling'],
          estimatedDuration: '6 weeks',
          learningResources: [
            { title: 'React Official Learn Guide', provider: 'React.dev', url: 'https://react.dev/learn' },
          ],
          practicalTasks: [
            { id: 'dmt-10', title: 'Build a full-stack campus issue tracker or expense ledger', completed: false },
          ],
          targetDate: addDaysIso(119),
          status: 'upcoming',
        },
        {
          id: 'demo-ms-6',
          order: 6,
          title: 'Hackathons, Portfolio & First Internship Prep',
          description:
            'Ship 2–3 documented projects, participate in a student hackathon, refine a 1-page technical resume, and apply early.',
          whyItMatters: 'Demonstrated execution in real projects and hackathons sets first/second-year applicants apart.',
          skillsRequired: ['Portfolio Storytelling', 'Technical Communication', 'Mock Interviews'],
          estimatedDuration: '4 weeks',
          learningResources: [
            { title: 'Full-Stack Developer Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/full-stack' },
          ],
          practicalTasks: [
            { id: 'dmt-11', title: 'Submit a working prototype in a student hackathon', completed: false },
            { id: 'dmt-12', title: 'Apply to 5 beginner-friendly summer internships or fellowships', completed: false },
          ],
          targetDate: addDaysIso(150),
          status: 'upcoming',
        },
      ],
      updatedAt: now,
    },
    skills: [
      { id: 'sk-1', skillName: 'Python Fundamentals', category: 'Core', proficiencyLevel: 'Beginner', targetLevel: 'Intermediate', status: 'acquired' },
      { id: 'sk-2', skillName: 'HTML5 Semantics', category: 'Technical', proficiencyLevel: 'Beginner', targetLevel: 'Intermediate', status: 'acquired' },
      { id: 'sk-3', skillName: 'JavaScript (ES6+)', category: 'Technical', proficiencyLevel: 'Beginner', targetLevel: 'Intermediate', status: 'learning' },
      { id: 'sk-4', skillName: 'CSS Layout & Responsive Design', category: 'Technical', proficiencyLevel: 'Not Started', targetLevel: 'Intermediate', status: 'learning' },
      { id: 'sk-5', skillName: 'Git & GitHub', category: 'Tools', proficiencyLevel: 'Not Started', targetLevel: 'Intermediate', status: 'gap' },
      { id: 'sk-6', skillName: 'Data Structures & Algorithms', category: 'Core', proficiencyLevel: 'Not Started', targetLevel: 'Intermediate', status: 'gap' },
      { id: 'sk-7', skillName: 'SQL & Relational Modeling', category: 'Technical', proficiencyLevel: 'Not Started', targetLevel: 'Beginner', status: 'gap' },
    ],
    learningPlan: {
      careerGoal: 'Software Developer',
      weeklyStudyFocus: 'Build JavaScript interactivity and Git version control while practicing foundational problem solving.',
      recommendedPaths: [
        {
          level: 'Beginner',
          focusTitle: 'Web Foundations & Scripting Fluency',
          skills: ['HTML5', 'CSS Flexbox/Grid', 'JavaScript Functions & DOM', 'Git Basics'],
          description: 'Build interactive browser tools and track every change cleanly with Git.',
        },
        {
          level: 'Intermediate',
          focusTitle: 'Component Architecture & Algorithms',
          skills: ['React', 'TypeScript', 'Arrays, Maps & Trees', 'REST APIs'],
          description: 'Structure scalable UIs and solve technical screening problems systematically.',
        },
        {
          level: 'Advanced',
          focusTitle: 'Full-Stack Systems & Production Quality',
          skills: ['Databases & Indexing', 'Authentication', 'Testing', 'Deployment'],
          description: 'Ship reliable end-to-end applications ready for internship interviews.',
        },
      ],
      dailyTasks: [
        { id: 'dl-1', title: 'Practice JavaScript array methods (map, filter, reduce) — 25m', durationMinutes: 25, completed: true },
        { id: 'dl-2', title: 'Add attendance summary calculation to project — 35m', durationMinutes: 35, completed: false },
        { id: 'dl-3', title: 'Read Git branching fundamentals on git-scm.com — 20m', durationMinutes: 20, completed: false },
      ],
      skillGapsSummary: [
        {
          skill: 'Git & GitHub',
          priority: 'High',
          reason: 'Essential for publishing projects, collaborating in hackathons, and sharing portfolio code.',
          nextAction: 'Initialize a repository for your Attendance Manager project and write a clear README.',
        },
        {
          skill: 'JavaScript DOM & State',
          priority: 'High',
          reason: 'Bridges your existing HTML knowledge to dynamic, interactive web applications.',
          nextAction: 'Implement live attendance filtering and local persistence without page reloads.',
        },
        {
          skill: 'Data Structures & Complexity',
          priority: 'Foundational',
          reason: 'Core requirement for college CS courses and summer technical internships.',
          nextAction: 'Solve 2 beginner array/string problems every Tuesday and Thursday.',
        },
      ],
      updatedAt: now,
    },
    resources: [
      {
        id: 'res-1',
        title: 'MDN JavaScript First Steps & DOM Guide',
        provider: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript',
        level: 'Beginner',
        skillTag: 'JavaScript (ES6+)',
        type: 'Documentation',
        estimatedHours: 8,
        completed: false,
        saved: true,
        rating: 5,
      },
      {
        id: 'res-2',
        title: 'Responsive Web Design Certification Labs',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
        level: 'Beginner',
        skillTag: 'CSS Layout & Responsive Design',
        type: 'Practice',
        estimatedHours: 12,
        completed: false,
        saved: true,
      },
      {
        id: 'res-3',
        title: 'Pro Git Book — Chapters 1 to 3',
        provider: 'Git SCM',
        url: 'https://git-scm.com/doc',
        level: 'Beginner',
        skillTag: 'Git & GitHub',
        type: 'Documentation',
        estimatedHours: 4,
        completed: false,
        saved: false,
      },
      {
        id: 'res-4',
        title: 'Programming, Data Structures & Algorithms using Python',
        provider: 'NPTEL',
        url: 'https://nptel.ac.in/',
        level: 'Intermediate',
        skillTag: 'Data Structures & Algorithms',
        type: 'Course',
        estimatedHours: 24,
        completed: false,
        saved: true,
      },
      {
        id: 'res-5',
        title: 'Thinking in React — Official Interactive Tutorial',
        provider: 'React.dev',
        url: 'https://react.dev/learn',
        level: 'Intermediate',
        skillTag: 'React',
        type: 'Documentation',
        estimatedHours: 6,
        completed: false,
        saved: false,
      },
    ],
    projects: [
      {
        id: 'demo-proj-1',
        projectName: 'CLI Study & Grade Calculator',
        problemStatement: 'Track semester internal marks and GPA targets cleanly from the terminal.',
        description:
          'First beginner Python project built during semester 1 to practice loops, dictionaries, and clean function decomposition.',
        difficulty: 'Beginner',
        estimatedDuration: '1 week',
        technologies: ['Python'],
        skillsGained: ['Python Syntax', 'Input Validation', 'Modular Functions'],
        learningObjectives: ['Handle invalid numeric inputs gracefully', 'Compute weighted GPA formulas'],
        tasks: [
          { id: 'p1-t1', title: 'Design menu loop and subject input prompts', completed: true },
          { id: 'p1-t2', title: 'Add weighted GPA calculation and summary table', completed: true },
          { id: 'p1-t3', title: 'Export semester summary to a text report', completed: true },
        ],
        status: 'completed',
        githubUrl: '',
        notes: 'Completed first beginner project; great practice with Python dictionaries.',
      },
      {
        id: 'demo-proj-2',
        projectName: 'Student Attendance Management System',
        problemStatement: 'Help lab representatives track class attendance percentages and alert below-75% thresholds.',
        description:
          'Interactive browser tool built with HTML, CSS, and JavaScript to record daily attendance, compute subject-wise percentages, and highlight threshold warnings.',
        difficulty: 'Beginner',
        estimatedDuration: '2 weeks',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        skillsGained: ['DOM Manipulation', 'State Persistence', 'UI Table Design'],
        learningObjectives: [
          'Structure clean table layouts for student rosters',
          'Calculate real-time attendance percentages accurately',
          'Publish well-documented code to GitHub',
        ],
        tasks: [
          { id: 'p2-t1', title: 'Create the responsive roster interface', completed: true },
          { id: 'p2-t2', title: 'Add student records with roll number validation', completed: true },
          { id: 'p2-t3', title: 'Implement daily present/absent marking', completed: false },
          { id: 'p2-t4', title: 'Add attendance summary & 75% alert calculation', completed: false },
          { id: 'p2-t5', title: 'Publish the project on GitHub with screenshots', completed: false },
        ],
        status: 'in_progress',
        githubUrl: '',
        notes: 'Roster creation done; working on attendance calculation logic next.',
      },
      {
        id: 'demo-proj-3',
        projectName: 'Campus Study Group Matcher',
        problemStatement: 'Connect first-year students looking for peers studying the same engineering courses.',
        description:
          'Structured filterable directory where students list courses, study times, and preferred collaboration modes.',
        difficulty: 'Intermediate',
        estimatedDuration: '3 weeks',
        technologies: ['React', 'TypeScript', 'Tailwind CSS'],
        skillsGained: ['Component State', 'Multi-criteria Filtering', 'Accessible Forms'],
        learningObjectives: ['Build reusable filterable list interfaces', 'Design clean empty and search states'],
        tasks: [
          { id: 'p3-t1', title: 'Define student study card data model', completed: false },
          { id: 'p3-t2', title: 'Build subject and time-slot filter controls', completed: false },
          { id: 'p3-t3', title: 'Add form to post a new study session', completed: false },
        ],
        status: 'saved',
        githubUrl: '',
        notes: '',
      },
    ],
    opportunityTracking: [
      { opportunityId: 'opp-sih', status: 'bookmarked', updatedAt: now },
      { opportunityId: 'opp-nptel', status: 'preparing', updatedAt: now },
    ],
    weeklyPlan: {
      id: 'demo-week-001',
      studentId: 'demo-rahul-001',
      weekStartDate: weekStart,
      weeklyGoals: [
        'Finish attendance marking and summary logic in Student Attendance Management System',
        'Complete 3 foundational JavaScript array & function exercises',
        'Initialize your first GitHub repository with a structured README',
      ],
      dailyAvailabilityMinutes: 45,
      tasks: [
        {
          id: 'wt-mon',
          day: 'Monday',
          title: 'Learn JavaScript functions, scope & array methods',
          category: 'Learning',
          durationMinutes: 40,
          whyItMatters: 'Core building block for interactive web apps in Milestone 2.',
          status: 'completed',
        },
        {
          id: 'wt-tue',
          day: 'Tuesday',
          title: 'Solve 3 beginner array & logic exercises in Python/JS',
          category: 'Learning',
          durationMinutes: 45,
          whyItMatters: 'Keeps problem-solving muscles sharp alongside web practice.',
          status: 'completed',
        },
        {
          id: 'wt-wed',
          day: 'Wednesday',
          title: 'Learn Git init, commit, and GitHub push workflow',
          category: 'Learning',
          durationMinutes: 35,
          whyItMatters: 'Prepares you to publish your Attendance Manager code publicly.',
          status: 'pending',
        },
        {
          id: 'wt-thu',
          day: 'Thursday',
          title: 'Implement present/absent marking in Attendance System',
          category: 'Project',
          durationMinutes: 45,
          whyItMatters: 'Advances your active beginner portfolio project.',
          status: 'pending',
        },
        {
          id: 'wt-fri',
          day: 'Friday',
          title: 'Add subject percentage summary & 75% alert calculation',
          category: 'Project',
          durationMinutes: 45,
          whyItMatters: 'Completes the primary problem statement of your project.',
          status: 'pending',
        },
        {
          id: 'wt-sat',
          day: 'Saturday',
          title: 'Review Smart India Hackathon sample problem statements',
          category: 'Opportunity',
          durationMinutes: 30,
          whyItMatters: 'Helps you spot what beginner teams build in national hackathons.',
          status: 'pending',
        },
        {
          id: 'wt-sun',
          day: 'Sunday',
          title: 'Review weekly progress and plan next week milestones',
          category: 'Planning',
          durationMinutes: 25,
          whyItMatters: 'Consistent reflection prevents overwhelm and keeps momentum steady.',
          status: 'pending',
        },
      ],
      updatedAt: now,
    },
    mentorMessages: [
      {
        id: 'demo-msg-1',
        role: 'assistant',
        content:
          "Welcome to CareerOS, **Rahul**! I can see you're a **1st-year B.Tech Computer Science student** aiming for **Software Developer**, with foundational **Python & HTML** and your **Student Attendance Management System** currently in progress.\n\nSince you have already completed your Programming Fundamentals milestone, your highest-leverage focus right now is **Milestone 2: HTML, CSS & Interactive JavaScript** alongside publishing your attendance project on GitHub.",
        whyThisMatters:
          'Turning your HTML knowledge into interactive JavaScript projects gives you tangible proof of skill before your second-year internship season.',
        nextMilestoneHint: 'Milestone 2: HTML, CSS & Interactive JavaScript (in progress)',
        suggestedTasks: [
          {
            title: 'Implement daily attendance toggle state in JS',
            description: 'Wire checkboxes/buttons in your Attendance Management System to update student totals.',
            durationMinutes: 40,
            category: 'Project',
          },
          {
            title: 'Push Attendance System to GitHub with README',
            description: 'Practice git init, add, commit, and write a clear 4-section README.',
            durationMinutes: 30,
            category: 'Learning',
          },
        ],
        proposedGoalChange: null,
        tasksAddedToPlan: false,
        timestamp: now,
      },
    ],
    notifications: [
      {
        id: 'notif-1',
        title: 'Demo Mode Active (Rahul)',
        message: 'You are exploring Rahul’s 1st-year Engineering demo profile. Changes stay isolated in demo storage.',
        createdAt: now,
        read: false,
      },
      {
        id: 'notif-2',
        title: 'Active Milestone Reminder',
        message: 'Milestone 2 (HTML, CSS & Interactive JavaScript) has 2 remaining practical tasks.',
        createdAt: now,
        read: false,
      },
    ],
    hackathonsParticipated: 0,
  };
}

function getMondayIso(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split('T')[0];
}

export function addDaysIso(days: number): string {
  const d = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return d.toISOString().split('T')[0];
}
