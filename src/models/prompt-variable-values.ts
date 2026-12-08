import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type PromptVariableValues = {
  /** The text value that the variable maps to. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptVariableValuesSchema: Schema<PromptVariableValues> = s.object<PromptVariableValues>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
