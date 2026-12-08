import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls long-term memory extraction for this event. When set to SKIP, the event is stored in
 * short-term memory but is excluded from long-term memory extraction. If not specified, the event
 * is processed for extraction as usual.
 */
export const ExtractionMode = {
  Skip: "SKIP",
} as const;
export type ExtractionMode = (typeof ExtractionMode)[keyof typeof ExtractionMode] | (string & {});

export const extractionModeSchema: EnumSchema<ExtractionMode> = s.enumOf<ExtractionMode>(ExtractionMode);
