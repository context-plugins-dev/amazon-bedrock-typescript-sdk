import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailOutputContent = {
  /** The specific text for the output content produced by the guardrail. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailOutputContentSchema: Schema<GuardrailOutputContent> = s.object<GuardrailOutputContent>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
