import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optimizedPromptStreamSchema, type OptimizedPromptStream } from "./optimized-prompt-stream.js";

export type OptimizePromptResponse = {
  /** Exactly one member is set. */
  optimizedPrompt: OptimizedPromptStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optimizePromptResponseSchema: Schema<OptimizePromptResponse> = s.object<OptimizePromptResponse>(
  {
    optimizedPrompt: optimizedPromptStreamSchema,
  },
  { additionalProperties: s.json() },
);
