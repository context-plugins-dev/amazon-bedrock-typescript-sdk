import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGuardrailRegexSchema, type ActionGuardrailRegex } from "./action-guardrail-regex.js";
import {
  inputActionGuardrailRegexSchema,
  type InputActionGuardrailRegex,
} from "./input-action-guardrail-regex.js";
import {
  outputActionGuardrailRegexSchema,
  type OutputActionGuardrailRegex,
} from "./output-action-guardrail-regex.js";

export type GuardrailRegex = {
  /** The name of the regular expression for the guardrail. */
  name: string;
  /** The description of the regular expression for the guardrail. */
  description?: string;
  /** The pattern of the regular expression configured for the guardrail. */
  pattern: string;
  /** The action taken when a match to the regular expression is detected. */
  action: ActionGuardrailRegex;
  /**
   * The action to take when harmful content is detected in the input. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action but
   * return detection information in the trace response.
   */
  inputAction?: InputActionGuardrailRegex;
  /**
   * The action to take when harmful content is detected in the output. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action but
   * return detection information in the trace response.
   */
  outputAction?: OutputActionGuardrailRegex;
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

export const guardrailRegexSchema: Schema<GuardrailRegex> = s.object<GuardrailRegex>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    pattern: s.string(),
    action: actionGuardrailRegexSchema,
    inputAction: s.optional(s.lazy(() => inputActionGuardrailRegexSchema)),
    outputAction: s.optional(s.lazy(() => outputActionGuardrailRegexSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
