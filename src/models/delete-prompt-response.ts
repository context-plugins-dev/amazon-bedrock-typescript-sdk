import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePromptResponse = {
  /** The unique identifier of the prompt that was deleted. */
  id: string;
  /** The version of the prompt that was deleted. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePromptResponseSchema: Schema<DeletePromptResponse> = s.object<DeletePromptResponse>(
  {
    id: s.string(),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
