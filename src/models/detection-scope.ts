import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DetectionScope = {
  Standard: "STANDARD",
  Custom: "CUSTOM",
} as const;
export type DetectionScope = (typeof DetectionScope)[keyof typeof DetectionScope] | (string & {});

export const detectionScopeSchema: EnumSchema<DetectionScope> = s.enumOf<DetectionScope>(DetectionScope);
