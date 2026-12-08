import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptInputVariable = {
  /** The name of the variable. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptInputVariableSchema: Schema<PromptInputVariable> = s.object<PromptInputVariable>(
  {
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
