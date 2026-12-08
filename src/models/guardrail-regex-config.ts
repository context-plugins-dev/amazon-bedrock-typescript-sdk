import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailRegexConfigSchema,
  type ActionGuardrailRegexConfig,
} from "./action-guardrail-regex-config.js";
import {
  inputActionGuardrailRegexConfigSchema,
  type InputActionGuardrailRegexConfig,
} from "./input-action-guardrail-regex-config.js";
import {
  outputActionGuardrailRegexConfigSchema,
  type OutputActionGuardrailRegexConfig,
} from "./output-action-guardrail-regex-config.js";

export type GuardrailRegexConfig = {
  /** The name of the regular expression to configure for the guardrail. */
  name: string;
  /** The description of the regular expression to configure for the guardrail. */
  description?: string;
  /** The regular expression pattern to configure for the guardrail. */
  pattern: string;
  /** The guardrail action to configure when matching regular expression is detected. */
  action: ActionGuardrailRegexConfig;
  /**
   * Specifies the action to take when harmful content is detected in the input. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  inputAction?: InputActionGuardrailRegexConfig;
  /**
   * Specifies the action to take when harmful content is detected in the output. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  outputAction?: OutputActionGuardrailRegexConfig;
  /**
   * Specifies whether to enable guardrail evaluation on the input. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  inputEnabled?: boolean;
  /**
   * Specifies whether to enable guardrail evaluation on the output. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  outputEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailRegexConfigSchema: Schema<GuardrailRegexConfig> = s.object<GuardrailRegexConfig>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    pattern: s.string(),
    action: actionGuardrailRegexConfigSchema,
    inputAction: s.optional(s.lazy(() => inputActionGuardrailRegexConfigSchema)),
    outputAction: s.optional(s.lazy(() => outputActionGuardrailRegexConfigSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
