import type { Programme } from "./programmeTypes";
import { iiscInstitution } from "./instIisc";
import { iitmInstitution } from "./instIitm";
import { iitbInstitution } from "./instIitb";
import { iitdInstitution } from "./instIitd";
import { cqtInstitution } from "./instCqt";
import { ntuInstitution } from "./instNtu";

export type Institution = Programme;
export type { ProgrammeSection as InstitutionSection, ProgrammeRef as InstitutionRef } from "./programmeTypes";

// Order: by country (India, Singapore, USA, China), then by importance.
export const institutions: Institution[] = [iiscInstitution, iitmInstitution, iitbInstitution, iitdInstitution, cqtInstitution, ntuInstitution];

export function getInstitutionBySlug(slug: string): Institution | undefined {
  return institutions.find((p) => p.slug === slug);
}

export const INSTITUTIONS_REVIEWED = "December 2026";
