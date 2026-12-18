// The earlier agency projects joined to their Behance details (agencyWork.behance.json, written by
// scripts/behance-sync.mjs). Import this from server components only: AgencyWork.tsx runs in the
// browser and imports agencyWork.ts, which keeps these details out of the page's script.

import synced from './agencyWork.behance.json';
import { AGENCY_WORK, type AgencyWork, type BehanceDetails } from './agencyWork';

const DETAILS = ((synced as unknown) as { projects?: Record<string, BehanceDetails> }).projects ?? {};

/** Every agency project, with `behance` set once it has been synced. */
export const AGENCY_WORK_DETAILED: AgencyWork[] = AGENCY_WORK.map((w) =>
  DETAILS[w.slug] ? { ...w, behance: DETAILS[w.slug] } : w,
);

/** One project's Behance details, if synced. */
export const behanceDetails = (slug: string): BehanceDetails | undefined => DETAILS[slug];
