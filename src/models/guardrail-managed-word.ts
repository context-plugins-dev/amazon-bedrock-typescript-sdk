import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailManagedWordSchema,
  type ActionGuardrailManagedWord,
} from "./action-guardrail-managed-word.js";

export type GuardrailManagedWord = {
  /** The match for the managed word. */
  match: string;
  /** The type for the managed word. @default "PROFANITY" */
  type?: "PROFANITY";
  /** The action for the managed word. */
  action: ActionGuardrailManagedWord;
  /**
   * Indicates whether managed word content that breaches the guardrail configuration is detected.
   */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailManagedWordSchema: Schema<GuardrailManagedWord> = s.object<GuardrailManagedWord>(
  {
    match: s.string(),
    type: s.defaulted(s.literal("PROFANITY"), "PROFANITY"),
    action: actionGuardrailManagedWordSchema,
    detected: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
