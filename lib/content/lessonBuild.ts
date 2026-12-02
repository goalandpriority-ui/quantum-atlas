import type { LessonBlock, LessonDiagramId } from "./lessonTypes";

// Small builders that keep lesson files readable.
export const p = (text: string): LessonBlock => ({ t: "p", text });
export const h3 = (text: string): LessonBlock => ({ t: "h3", text });
export const ul = (...items: string[]): LessonBlock => ({ t: "ul", items });
export const ol = (...items: string[]): LessonBlock => ({ t: "ol", items });
export const math = (lines: string[], caption?: string): LessonBlock => ({ t: "math", lines, caption });
export const example = (title: string, ...steps: string[]): LessonBlock => ({ t: "example", title, steps });
export const callout = (title: string, text: string): LessonBlock => ({ t: "callout", title, text });
export const diagram = (id: LessonDiagramId, caption: string): LessonBlock => ({ t: "diagram", id, caption });
export const table = (head: string[], rows: string[][], caption?: string): LessonBlock => ({ t: "table", head, rows, caption });
export const check = (...items: [string, string][]): LessonBlock => ({ t: "check", items: items.map(([q, a]) => ({ q, a })) });
