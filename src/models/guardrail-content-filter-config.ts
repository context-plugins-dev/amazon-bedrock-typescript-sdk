import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputActionGuardrailContentFilterConfigSchema,
  type InputActionGuardrailContentFilterConfig,
} from "./input-action-guardrail-content-filter-config.js";
import {
  inputModalityAmazonBedrockGuardrailsApiSchema,
  type InputModalityAmazonBedrockGuardrailsApi,
} from "./input-modality-amazon-bedrock-guardrails-api.js";
import { inputStrengthSchema, type InputStrength } from "./input-strength.js";
import {
  outputActionVariantXgedalSchema,
  type OutputActionVariantXgedal,
} from "./output-action-variant-xgedal.js";
import {
  outputModalityAmazonBedrockGuardrailsApiSchema,
  type OutputModalityAmazonBedrockGuardrailsApi,
} from "./output-modality-amazon-bedrock-guardrails-api.js";
import { outputStrengthSchema, type OutputStrength } from "./output-strength.js";
import { typeSexualSchema, type TypeSexual } from "./type-sexual.js";

export type GuardrailContentFilterConfig = {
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
  /** The input modalities selected for the guardrail content filter configuration. */
  inputModalities?: InputModalityAmazonBedrockGuardrailsApi[];
  /** The output modalities selected for the guardrail content filter configuration. */
  outputModalities?: OutputModalityAmazonBedrockGuardrailsApi[];
  /**
   * Specifies the action to take when harmful content is detected. Supported values include: BLOCK
   * – Block the content and replace it with blocked messaging. NONE – Take no action but return
   * detection information in the trace response.
   */
  inputAction?: InputActionGuardrailContentFilterConfig;
  /**
   * Specifies the action to take when harmful content is detected in the output. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  outputAction?: OutputActionVariantXgedal;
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

export const guardrailContentFilterConfigSchema: Schema<GuardrailContentFilterConfig> =
  s.object<GuardrailContentFilterConfig>(
    {
      type: typeSexualSchema,
      inputStrength: inputStrengthSchema,
      outputStrength: outputStrengthSchema,
      inputModalities: s.optional(s.array(s.lazy(() => inputModalityAmazonBedrockGuardrailsApiSchema))),
      outputModalities: s.optional(s.array(s.lazy(() => outputModalityAmazonBedrockGuardrailsApiSchema))),
      inputAction: s.optional(s.lazy(() => inputActionGuardrailContentFilterConfigSchema)),
      outputAction: s.optional(s.lazy(() => outputActionVariantXgedalSchema)),
      inputEnabled: s.optional(s.boolean()),
      outputEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
