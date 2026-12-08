import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputActionSchema, type InputAction } from "./input-action.js";
import { outputActionSchema, type OutputAction } from "./output-action.js";

export type GuardrailManagedWords = {
  /**
   * ManagedWords$type The managed word type that was configured for the guardrail. (For now, we
   * only offer profanity word list)
   *
   * @default "PROFANITY"
   */
  type?: "PROFANITY";
  /**
   * The action to take when harmful content is detected in the input. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action but
   * return detection information in the trace response.
   */
  inputAction?: InputAction;
  /**
   * The action to take when harmful content is detected in the output. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action but
   * return detection information in the trace response.
   */
  outputAction?: OutputAction;
  /**
   * Indicates whether guardrail evaluation is enabled on the input. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  inputEnabled?: boolean;
  /**
   * Indicates whether guardrail evaluation is enabled on the output. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  outputEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailManagedWordsSchema: Schema<GuardrailManagedWords> = s.object<GuardrailManagedWords>(
  {
    type: s.defaulted(s.literal("PROFANITY"), "PROFANITY"),
    inputAction: s.optional(s.lazy(() => inputActionSchema)),
    outputAction: s.optional(s.lazy(() => outputActionSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
