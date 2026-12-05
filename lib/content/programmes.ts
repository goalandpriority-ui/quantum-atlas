import type { Programme } from "./programmeTypes";
import { usaProgramme } from "./programmesUsa";
import { chinaProgramme } from "./programmesChina";
import { indiaProgramme } from "./programmesIndia";
import { singaporeProgramme } from "./programmesSingapore";

export type { Programme, ProgrammeSection, ProgrammeRef } from "./programmeTypes";

// Order: the four focus countries.
export const programmes: Programme[] = [usaProgramme, chinaProgramme, indiaProgramme, singaporeProgramme];

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}

export const PROGRAMMES_REVIEWED = "December 2026";
