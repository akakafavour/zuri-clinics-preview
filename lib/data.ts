// Back-compat re-exports. Source of truth: src/content/clinic.ts
export { clinic, treatments, WA, wa, bookingMessage, IS_PREVIEW } from "@/src/content/clinic";
export type { Treatment, ClinicLocation, BookDetail } from "@/src/content/clinic";
import { clinic } from "@/src/content/clinic";
export const locations = clinic.locations.map((l) => l.name);
