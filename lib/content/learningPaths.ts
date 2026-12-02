import type { LearningPathData } from "./learningPathTypes";
import { qse } from "./paths/path-qse";
import { crypto } from "./paths/path-crypto";
import { researcher } from "./paths/path-researcher";
import { business } from "./paths/path-business";
import { curious } from "./paths/path-curious";
import { interview } from "./paths/path-interview";
import { hardware } from "./paths/path-hardware";
import { networking } from "./paths/path-networking";

export const LEARNING_PATHS_REVIEWED = "December 2026";

export const learningPaths: LearningPathData[] = [qse, crypto, researcher, business, curious, interview, hardware, networking];

export function getLearningPath(id: string): LearningPathData | undefined {
  return learningPaths.find((p) => p.id === id);
}

export function pathMinutes(p: LearningPathData): number {
  return p.stages.reduce((a, s) => a + s.steps.reduce((b, st) => b + st.minutes, 0), 0);
}

export function pathStepCount(p: LearningPathData): number {
  return p.stages.reduce((a, s) => a + s.steps.length, 0);
}

export function formatMinutes(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r === 0 ? `${h} h` : `${h} h ${r} min`;
}

