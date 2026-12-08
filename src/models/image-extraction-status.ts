import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether image extraction is enabled or disabled. */
export const ImageExtractionStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ImageExtractionStatus =
  | (typeof ImageExtractionStatus)[keyof typeof ImageExtractionStatus]
  | (string & {});

export const imageExtractionStatusSchema: EnumSchema<ImageExtractionStatus> =
  s.enumOf<ImageExtractionStatus>(ImageExtractionStatus);
