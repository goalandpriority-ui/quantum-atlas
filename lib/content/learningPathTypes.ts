export type StepKind = "lesson" | "lab" | "reference" | "paper" | "algorithm" | "course" | "tool" | "page";

export type PathStep = {
  href: string;
  label: string;
  kind: StepKind;
  /** Level label for lessons, or a short type label for everything else. */
  tag: string;
  /** Reading or working time in minutes. Lesson times are word count / 230. Others are my estimates. */
  minutes: number;
  /** Why this step sits here in the path. */
  why: string;
  /** What to concentrate on. */
  focus: string[];
  /** One self-check question to answer before moving on. */
  check: string;
};

export type PathStage = {
  title: string;
  goal: string;
  steps: PathStep[];
  milestone: string;
};

export type PathPace = { name: string; summary: string; weeks: { label: string; tasks: string }[] };

export type PathLink = { href: string; label: string; why: string };

export type LearningPathData = {
  id: string;
  title: string;
  icon: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  difficulty: string;
  outcome: string;
  intro: string[];
  fits: string[];
  notFor: string[];
  selfCheck: string[];
  stages: PathStage[];
  paces: PathPace[];
  pitfalls: string[];
  afterwards: PathLink[];
  faq: { q: string; a: string }[];
};
