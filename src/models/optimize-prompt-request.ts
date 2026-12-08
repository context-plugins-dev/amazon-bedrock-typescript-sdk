import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputPromptSchema, type InputPrompt } from "./input-prompt.js";

export type OptimizePromptRequest = {
  /** Exactly one member is set. */
  input: InputPrompt;
  /** The unique identifier of the model that you want to optimize the prompt for. */
  targetModelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optimizePromptRequestSchema: Schema<OptimizePromptRequest> = s.object<OptimizePromptRequest>(
  {
    input: inputPromptSchema,
    targetModelId: s.string(),
  },
  { additionalProperties: s.json() },
);
