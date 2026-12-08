import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyzePromptEvent = {
  /** A message describing the analysis of the prompt. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyzePromptEventSchema: Schema<AnalyzePromptEvent> = s.object<AnalyzePromptEvent>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
