import type { RoadmapBootcampChallenge, RoadmapCareerPost, RoadmapDay, RoadmapFreelanceMilestone, RoadmapJobMilestone, RoadmapSnapshot } from "./types";

export type DayCareerContext = {
  bioUpdates: Array<{ id: string; afterDay: number; title: string; rationale: string; linkedinTitle: string; linkedinAbout?: string }>;
  skills: Array<{ id: string; afterDay: number; skill: string; evidence: string }>;
  posts: RoadmapCareerPost[];
  jobMilestone: RoadmapJobMilestone | null;
  freelanceMilestone: RoadmapFreelanceMilestone | null;
  bootcampChallenge: RoadmapBootcampChallenge | null;
  activeJobStage: RoadmapJobMilestone | null;
  isFridayRoutine: boolean;
  careerTaskIds: string[];
};

function getActiveJobStage(roadmap: RoadmapSnapshot, dayNumber: number): RoadmapJobMilestone | null {
  let active: RoadmapJobMilestone | null = null;
  for (const stage of roadmap.jobMilestones ?? []) if (stage.afterDay <= dayNumber) active = stage;
  return active;
}

function collectCareerTaskIds(input: {
  day: RoadmapDay;
  bioIds: string[];
  skillIds: string[];
  postIds: string[];
  jobMilestone: RoadmapJobMilestone | null;
  freelanceMilestone: RoadmapFreelanceMilestone | null;
  bootcampChallenge: RoadmapBootcampChallenge | null;
  isFridayRoutine: boolean;
  taskPrefix: string;
}): string[] {
  const { day, bioIds, skillIds, postIds, jobMilestone, freelanceMilestone, bootcampChallenge, isFridayRoutine, taskPrefix } = input;
  const cvIds = jobMilestone ? jobMilestone.cvSteps.map((_, idx) => `career-cv-${jobMilestone.id}-${idx + 1}`) : [];
  const flIds = freelanceMilestone ? freelanceMilestone.platforms.map((p) => `career-freelance-${freelanceMilestone.id}-${p}`) : [];
  const bcIds = bootcampChallenge ? [`career-bootcamp-${bootcampChallenge.id}`] : [];
  const fridayIds = isFridayRoutine ? [`${taskPrefix}career-friday-apply-${day.date}`, `${taskPrefix}career-friday-notes-${day.date}`] : [];
  return [...bioIds, ...skillIds, ...postIds, ...cvIds, ...flIds, ...bcIds, ...fridayIds];
}

export function getDayCareerContext(roadmap: RoadmapSnapshot, day: RoadmapDay, taskPrefix: string): DayCareerContext {
  const bioUpdates = (roadmap.careerMilestones ?? []).filter(
    (m) => m.afterDay === day.dayNumber || (day.dayNumber === 1 && m.afterDay === 0),
  );
  const skills = (roadmap.linkedinSkillMilestones ?? []).filter((m) => m.afterDay === day.dayNumber);
  const posts = (roadmap.careerPosts ?? []).filter((p) => p.afterDay === day.dayNumber);
  const jobMilestone = (roadmap.jobMilestones ?? []).find((j) => j.afterDay === day.dayNumber) ?? null;
  const freelanceMilestone = (roadmap.freelanceMilestones ?? []).find((f) => f.afterDay === day.dayNumber) ?? null;
  const bootcampChallenge = (roadmap.bootcampChallenges ?? []).find((c) => c.afterDay === day.dayNumber) ?? null;
  const activeJobStage = getActiveJobStage(roadmap, day.dayNumber);
  const isFridayRoutine = !jobMilestone && day.weekday === "sexta-feira" && Boolean(activeJobStage);

  const careerTaskIds = collectCareerTaskIds({
    day,
    bioIds: bioUpdates.map((m) => `career-bio-${m.id}`),
    skillIds: skills.map((s) => `career-skill-${s.id}`),
    postIds: posts.map((p) => `career-post-${p.id}`),
    jobMilestone,
    freelanceMilestone,
    bootcampChallenge,
    isFridayRoutine,
    taskPrefix,
  });

  return { bioUpdates, skills, posts, jobMilestone, freelanceMilestone, bootcampChallenge, activeJobStage, isFridayRoutine, careerTaskIds };
}

export function findCurrentDay(roadmap: RoadmapSnapshot, completed: Set<string>) {
  for (const day of roadmap.days) {
    for (const section of day.sections) {
      for (const task of section.tasks) if (!completed.has(task.id)) return day;
    }
  }
  return roadmap.days.at(-1);
}

export function countRoadmapTasks(roadmap: RoadmapSnapshot, completed: Set<string>, taskPrefix: string) {
  let total = 0;
  let done = 0;
  for (const day of roadmap.days) {
    for (const section of day.sections) {
      for (const task of section.tasks) {
        total += 1;
        if (completed.has(task.id)) done += 1;
      }
    }
    for (const id of getDayCareerContext(roadmap, day, taskPrefix).careerTaskIds) {
      total += 1;
      if (completed.has(id)) done += 1;
    }
  }
  return { total, done };
}

export function getDayHeadline(day: RoadmapDay) {
  return day.studyGuide?.title ?? day.note ?? day.sections[0]?.tasks[0]?.label ?? day.phaseTitle ?? "";
}

export function buildDayCardClasses(flags: {
  isCurrent: boolean;
  isProject: boolean;
  isOverdue: boolean;
  isCompleted: boolean;
  isJumped: boolean;
}) {
  return [
    flags.isCurrent ? "is-current" : "",
    flags.isProject ? "is-project" : "",
    flags.isOverdue ? "is-overdue" : "",
    flags.isCompleted ? "is-completed-day" : "",
    flags.isJumped ? "is-jumped" : "",
  ].filter(Boolean).join(" ");
}
