import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputActionSchema, type InputAction } from "./input-action.js";
import {
  inputModalityAmazonBedrockGuardrailsApiSchema,
  type InputModalityAmazonBedrockGuardrailsApi,
} from "./input-modality-amazon-bedrock-guardrails-api.js";
import { inputStrengthSchema, type InputStrength } from "./input-strength.js";
import { outputActionSchema, type OutputAction } from "./output-action.js";
import {
  outputModalityAmazonBedrockGuardrailsApiSchema,
  type OutputModalityAmazonBedrockGuardrailsApi,
} from "./output-modality-amazon-bedrock-guardrails-api.js";
import { outputStrengthSchema, type OutputStrength } from "./output-strength.js";
import { typeSexualSchema, type TypeSexual } from "./type-sexual.js";

export type GuardrailContentFilter = {
  /** The harmful category that the content filter is applied to. */
  type: TypeSexual;
  /**
   * The strength of the content filter to apply to prompts. As you increase the filter strength,
   * the likelihood of filtering harmful content increases and the probability of seeing harmful
   * content in your application reduces.
   */
  inputStrength: InputStrength;
  /**
   * The strength of the content filter to apply to model responses. As you increase the filter
   * strength, the likelihood of filtering harmful content increases and the probability of seeing
   * harmful content in your application reduces.
   */
  outputStrength: OutputStrength;
  /** The input modalities selected for the guardrail content filter. */
  inputModalities?: InputModalityAmazonBedrockGuardrailsApi[];
  /** The output modalities selected for the guardrail content filter. */
  outputModalities?: OutputModalityAmazonBedrockGuardrailsApi[];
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

export const guardrailContentFilterSchema: Schema<GuardrailContentFilter> = s.object<GuardrailContentFilter>(
  {
    type: typeSexualSchema,
    inputStrength: inputStrengthSchema,
    outputStrength: outputStrengthSchema,
    inputModalities: s.optional(s.array(s.lazy(() => inputModalityAmazonBedrockGuardrailsApiSchema))),
    outputModalities: s.optional(s.array(s.lazy(() => outputModalityAmazonBedrockGuardrailsApiSchema))),
    inputAction: s.optional(s.lazy(() => inputActionSchema)),
    outputAction: s.optional(s.lazy(() => outputActionSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
