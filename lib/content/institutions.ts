import type { Programme } from "./programmeTypes";
import { iiscInstitution } from "./instIisc";
import { iitmInstitution } from "./instIitm";
import { iitbInstitution } from "./instIitb";
import { iitdInstitution } from "./instIitd";
import { cqtInstitution } from "./instCqt";
import { ntuInstitution } from "./instNtu";
import { sqmsInstitution } from "./instSqms";
import { c2qaInstitution } from "./instC2qa";
import { qnextInstitution } from "./instQnext";
import { qsaInstitution } from "./instQsa";
import { qscInstitution } from "./instQsc";
import { ustcInstitution } from "./instUstc";
import { tsinghuaInstitution } from "./instTsinghua";
import { baqisInstitution } from "./instBaqis";
import { pkuInstitution } from "./instPku";

export type Institution = Programme;
export type { ProgrammeSection as InstitutionSection, ProgrammeRef as InstitutionRef } from "./programmeTypes";

// Order: by country (India, Singapore, USA, China), then by importance.
export const institutions: Institution[] = [iiscInstitution, iitmInstitution, iitbInstitution, iitdInstitution, cqtInstitution, ntuInstitution, sqmsInstitution, c2qaInstitution, qnextInstitution, qsaInstitution, qscInstitution, ustcInstitution, tsinghuaInstitution, baqisInstitution, pkuInstitution];

export function getInstitutionBySlug(slug: string): Institution | undefined {
  return institutions.find((p) => p.slug === slug);
}

export const INSTITUTIONS_REVIEWED = "December 2026";
