import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether video extraction is enabled or disabled. */
export const VideoExtractionStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type VideoExtractionStatus =
  | (typeof VideoExtractionStatus)[keyof typeof VideoExtractionStatus]
  | (string & {});

export const videoExtractionStatusSchema: EnumSchema<VideoExtractionStatus> =
  s.enumOf<VideoExtractionStatus>(VideoExtractionStatus);
