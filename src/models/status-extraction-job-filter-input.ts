import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the extraction job. If specified, only extraction jobs with this status are
 * returned.
 */
export const StatusExtractionJobFilterInput = {
  Failed: "FAILED",
} as const;
export type StatusExtractionJobFilterInput =
  | (typeof StatusExtractionJobFilterInput)[keyof typeof StatusExtractionJobFilterInput]
  | (string & {});

export const statusExtractionJobFilterInputSchema: EnumSchema<StatusExtractionJobFilterInput> =
  s.enumOf<StatusExtractionJobFilterInput>(StatusExtractionJobFilterInput);
