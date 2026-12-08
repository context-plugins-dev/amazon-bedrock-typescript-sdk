import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether audio extraction is enabled or disabled. */
export const AudioExtractionStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AudioExtractionStatus =
  | (typeof AudioExtractionStatus)[keyof typeof AudioExtractionStatus]
  | (string & {});

export const audioExtractionStatusSchema: EnumSchema<AudioExtractionStatus> =
  s.enumOf<AudioExtractionStatus>(AudioExtractionStatus);
