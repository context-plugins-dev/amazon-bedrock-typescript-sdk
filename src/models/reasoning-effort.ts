import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Level of reasoning effort applied during RFT training. Higher values may improve response quality
 * but increase training time.
 */
export const ReasoningEffort = {
  Low: "low",
  Medium: "medium",
  High: "high",
} as const;
export type ReasoningEffort = (typeof ReasoningEffort)[keyof typeof ReasoningEffort] | (string & {});

export const reasoningEffortSchema: EnumSchema<ReasoningEffort> = s.enumOf<ReasoningEffort>(ReasoningEffort);
