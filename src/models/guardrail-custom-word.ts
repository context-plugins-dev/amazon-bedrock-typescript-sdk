import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailCustomWordSchema,
  type ActionGuardrailCustomWord,
} from "./action-guardrail-custom-word.js";

export type GuardrailCustomWord = {
  /** The match for the custom word. */
  match: string;
  /** The action for the custom word. */
  action: ActionGuardrailCustomWord;
  /**
   * Indicates whether custom word content that breaches the guardrail configuration is detected.
   */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailCustomWordSchema: Schema<GuardrailCustomWord> = s.object<GuardrailCustomWord>(
  {
    match: s.string(),
    action: actionGuardrailCustomWordSchema,
    detected: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
