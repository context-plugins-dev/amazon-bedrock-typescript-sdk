import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputActionVariantFqjxnsSchema,
  type InputActionVariantFqjxns,
} from "./input-action-variant-fqjxns.js";
import {
  outputActionVariantXgedalSchema,
  type OutputActionVariantXgedal,
} from "./output-action-variant-xgedal.js";

export type GuardrailWordConfig = {
  /** Text of the word configured for the guardrail to block. */
  text: string;
  /**
   * Specifies the action to take when harmful content is detected in the input. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  inputAction?: InputActionVariantFqjxns;
  /**
   * Specifies the action to take when harmful content is detected in the output. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  outputAction?: OutputActionVariantXgedal;
  /**
   * Specifies whether to enable guardrail evaluation on the intput. When disabled, you aren't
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

export const guardrailWordConfigSchema: Schema<GuardrailWordConfig> = s.object<GuardrailWordConfig>(
  {
    text: s.string(),
    inputAction: s.optional(s.lazy(() => inputActionVariantFqjxnsSchema)),
    outputAction: s.optional(s.lazy(() => outputActionVariantXgedalSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
