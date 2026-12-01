import { part1 } from "./interviewPart1";
import { part2 } from "./interviewPart2";
import { part3 } from "./interviewPart3";
import { part4 } from "./interviewPart4";
import { extra } from "./interviewExtra";

export const INTERVIEW_REVIEWED = "December 2026";
export type Level = "Beginner" | "Intermediate" | "Advanced";
export type IQ = {
  q: string;
  a: string;
  level: Level;
  follow?: string;
  mistake?: string;
  links?: { href: string; label: string }[];
};
export type Topic = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  tests: string[];
  tips: string[];
  questions: IQ[];
  related: { href: string; label: string }[];
};

export const topics: Topic[] = [...part1, ...part2, ...part3, ...part4].map((t) => ({ ...t, questions: [...t.questions, ...(extra[t.slug] ?? [])] }));

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}
export const allQuestions = topics.flatMap((t) => t.questions.map((q) => ({ ...q, topic: t.slug, topicTitle: t.title })));
