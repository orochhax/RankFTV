export type EvolutionSourceKind = "roadmap" | "rankftv";

export type StudySession = {
  id: string;
  studyDate: string;
  minutes: number;
  source: "manual" | "timer";
  startedAt?: string | null;
  endedAt?: string | null;
};

export type StudyDayMetric = {
  date: string;
  minutes: number;
  targetMinutes: number;
  metDailyMinimum: boolean;
  originalDeficitMinutes: number;
  extraAppliedToDebtMinutes: number;
};

export type StudyWeekMetric = {
  weekStart: string;
  weekEnd: string;
  totalMinutes: number;
  targetMinutes: number;
  outstandingDebtMinutes: number;
  failedWeekdays: string[];
  days: StudyDayMetric[];
  score: number;
};

export type EvolutionScoreInput = {
  study: StudyWeekMetric;
  videoPublished: boolean;
  trainingDays: number;
  expectedTrainingDays: number;
  weightLogged: boolean;
};

export type EvolutionScore = {
  total: number;
  dataScience: number;
  rochaTech: number;
  instaShape: number;
};

export type RoadmapTask = {
  id: string;
  label: string;
  kind: "aula" | "quiz" | "simulacao" | "entrega" | "outro";
  durationMinutes: number | null;
  durationSeconds?: number | null;
  udemyCourseId?: number;
  udemyItemId?: number;
  sectionNumber?: number;
  itemNumber?: number | null;
};

export type RoadmapCourse = {
  id: string;
  title: string;
  url: string;
  lessons: RoadmapTask[];
  durationSource?: "catalogo" | "estimativa";
};

export type RoadmapStudyGuide = {
  mode: "pdf" | "video";
  title: string;
  pdfHref: string;
  localFileName: string;
  readingMinutes?: number;
  questionCount?: number;
  hasLab?: boolean;
  udemySummary: string;
  udemyFirstLectureUrl?: string;
};

export type RoadmapSpiralReview = {
  topic: string;
  task: string;
  ritual?: string;
};

export type RoadmapDay = {
  id: string;
  dayNumber: number;
  date: string;
  weekday: string;
  plannedMinutes: number;
  sections: Array<{ title: string; tasks: RoadmapTask[] }>;
  courses: RoadmapCourse[];
  studyGuide?: RoadmapStudyGuide;
  spiralReview?: RoadmapSpiralReview;
  phaseId?: string;
  phaseTitle?: string;
  kind?: "study" | "project" | "linkedin" | "holiday";
  projectSlug?: string;
  note?: string;
};

export type RoadmapCareerPost = {
  id: string;
  afterDay: number;
  title: string;
  hook: string;
  visualTip: string;
  outline: string[];
  copyText: string;
};

export type RoadmapJobMilestone = {
  id: string;
  afterDay: number;
  stageLabel: string;
  mode: string;
  roles: string[];
  booleanSearchBr: string;
  booleanSearchGlobal: string;
  cvHeadline: string;
  atsKeywords: string[];
  cvSteps: string[];
  cvBullets: string[];
  englishCv?: {
    headline: string;
    summary: string;
    bullets: string[];
  };
};

export type RoadmapFreelanceMilestone = {
  id: string;
  afterDay: number;
  stageLabel: string;
  platforms: Array<"99freelas" | "workana" | "upwork">;
  rateBr: string;
  rateGlobal?: string;
  newServices: string[];
  taglineBr: string;
  bioBr: string;
  skillsToAdd: string[];
  certificatesNote?: string;
  upworkTitle?: string;
  upworkOverview?: string;
};

export type RoadmapBootcampChallenge = {
  id: string;
  afterDay: number;
  sprint: string;
  title: string;
  clientBrief: string;
  timebox: string;
  aiWorkflowNote?: string;
  downloads?: Array<{ label: string; description: string; href: string }>;
  criteria: string[];
};

export type RoadmapSnapshot = {
  generatedAt: string;
  sourcePath: string;
  period: { start: string; end: string };
  totalBusinessDays: number;
  days: RoadmapDay[];
  totalPlannedMinutes?: number;
  phases?: Array<{ id: string; title: string; priority: string; description: string; start: string; end: string; days: number }>;
  holidays?: Array<{ date: string; name: string; scope: "nacional" | "estadual" | "municipal" }>;
  careerMilestones?: Array<{ id: string; afterDay: number; title: string; rationale: string; linkedinTitle: string; linkedinAbout?: string }>;
  linkedinSkillMilestones?: Array<{ id: string; afterDay: number; skill: string; evidence: string }>;
  careerPosts?: RoadmapCareerPost[];
  jobMilestones?: RoadmapJobMilestone[];
  freelanceMilestones?: RoadmapFreelanceMilestone[];
  bootcampChallenges?: RoadmapBootcampChallenge[];
  curation?: {
    basis: string;
    level: string;
    canonicalItems: number;
    activeUdemyItems: number;
    excludedItemsRemainInCanonicalSource: boolean;
  };
};

export type RankPendingItem = {
  id: string;
  title: string;
  priority: "P0" | "P1" | "P2";
  summary: string;
};

export type RankSnapshot = {
  generatedAt: string;
  sourcePath: string;
  updatedAt: string | null;
  progress: { percent: number; completed: number; total: number; remaining: number };
  items: RankPendingItem[];
};

export type StudyProject = {
  slug: string;
  code: string;
  date: string;
  title: string;
  summary: string;
  clientShowcase: {
    commercialTitle: string;
    painSolved: string;
    businessImpact: string;
    visualDemo: string;
    seriesNote?: string;
  };
  scenario: string;
  objective: string;
  tools: string[];
  skills: string[];
  downloads: Array<{ label: string; description: string; href: string }>;
  steps: Array<{ title: string; items: string[] }>;
  deliverables: string[];
  acceptance: string[];
  linkedin: string[];
};

export type FreelancePlatformId = "99freelas" | "workana" | "upwork";

export type FreelanceProfileField = {
  id: string;
  label: string;
  value: string;
  hint?: string;
  multiline?: boolean;
};

export type FreelancePlatformSetup = {
  id: FreelancePlatformId;
  name: string;
  statusLabel: string;
  unlockNote: string;
  profileUrl: string;
  warning?: string;
  suggestedRate: string;
  projectTicket: string;
  checklist: Array<{ id: string; label: string }>;
  fields: FreelanceProfileField[];
  skills: string[];
};

export type ProposalTemplate = {
  id: string;
  title: string;
  whenToUse: string;
  body: string;
};

export type StudentMetricTrend = "up" | "down" | "flat";

export type StudentProfileSnapshot = {
  updatedAt: string;
  currentRole: string;
  targetRole: string;
  stageBadge: string;
  alertBanner?: string | null;
  metrics: {
    technicalNoNotesPct: number;
    technicalDetail: string;
    technicalTrend?: StudentMetricTrend;
    technicalDelta?: string;
    executiveCommsScore: number;
    executiveCommsDetail: string;
    executiveCommsTrend?: StudentMetricTrend;
    executiveCommsDelta?: string;
    englishLevel: string;
    englishDetail: string;
    englishTrend?: StudentMetricTrend;
    englishDelta?: string;
    labsFirstTryLabel: string;
    labsFirstTryDetail: string;
    labsFirstTryTrend?: StudentMetricTrend;
    labsFirstTryDelta?: string;
  };
  careerNodes: Array<{ id: string; label: string; sub: string; day: number }>;
  spiralTopics: Array<{ id: string; label: string; status: "regrediu" | "revisar" | "consolidando" | "dominado" | "proximo"; level: number }>;
};
