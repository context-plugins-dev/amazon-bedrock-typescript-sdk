import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textPromptSchema, type TextPrompt } from "./text-prompt.js";

/** Exactly one member is set. */
export type OptimizedPrompt = {
  textPrompt?: TextPrompt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optimizedPromptSchema: Schema<OptimizedPrompt> = s.object<OptimizedPrompt>(
  {
    textPrompt: s.optional(s.lazy(() => textPromptSchema)),
  },
  { additionalProperties: s.json() },
);
