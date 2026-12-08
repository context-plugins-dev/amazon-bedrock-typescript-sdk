import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Mode for sensitive data detection */
export const DetectionMode = {
  Detection: "DETECTION",
  DetectionAndRedaction: "DETECTION_AND_REDACTION",
} as const;
export type DetectionMode = (typeof DetectionMode)[keyof typeof DetectionMode] | (string & {});

export const detectionModeSchema: EnumSchema<DetectionMode> = s.enumOf<DetectionMode>(DetectionMode);
