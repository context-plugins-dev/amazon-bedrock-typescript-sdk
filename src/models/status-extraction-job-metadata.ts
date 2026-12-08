import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the extraction job. */
export const StatusExtractionJobMetadata = {
  Failed: "FAILED",
} as const;
export type StatusExtractionJobMetadata =
  | (typeof StatusExtractionJobMetadata)[keyof typeof StatusExtractionJobMetadata]
  | (string & {});

export const statusExtractionJobMetadataSchema: EnumSchema<StatusExtractionJobMetadata> =
  s.enumOf<StatusExtractionJobMetadata>(StatusExtractionJobMetadata);
