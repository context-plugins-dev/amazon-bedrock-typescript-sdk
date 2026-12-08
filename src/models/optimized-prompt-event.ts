import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optimizedPromptSchema, type OptimizedPrompt } from "./optimized-prompt.js";

export type OptimizedPromptEvent = {
  /** Exactly one member is set. */
  optimizedPrompt?: OptimizedPrompt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optimizedPromptEventSchema: Schema<OptimizedPromptEvent> = s.object<OptimizedPromptEvent>(
  {
    optimizedPrompt: s.optional(s.lazy(() => optimizedPromptSchema)),
  },
  { additionalProperties: s.json() },
);
