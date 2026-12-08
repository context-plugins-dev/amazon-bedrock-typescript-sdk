import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the metadata value is extracted by the LLM or passed through deterministically
 * from the event.
 */
export const ExtractionType = {
  LlmInferred: "LLM_INFERRED",
  StrictlyConsistent: "STRICTLY_CONSISTENT",
} as const;
export type ExtractionType = (typeof ExtractionType)[keyof typeof ExtractionType] | (string & {});

export const extractionTypeSchema: EnumSchema<ExtractionType> = s.enumOf<ExtractionType>(ExtractionType);
