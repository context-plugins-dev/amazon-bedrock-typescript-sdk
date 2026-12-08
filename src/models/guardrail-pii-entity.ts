import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockGuardrailsApiSchema,
  type ActionAmazonBedrockGuardrailsApi,
} from "./action-amazon-bedrock-guardrails-api.js";
import {
  inputActionGuardrailPiiEntitySchema,
  type InputActionGuardrailPiiEntity,
} from "./input-action-guardrail-pii-entity.js";
import {
  outputActionGuardrailPiiEntitySchema,
  type OutputActionGuardrailPiiEntity,
} from "./output-action-guardrail-pii-entity.js";
import { typeGuardrailPiiEntitySchema, type TypeGuardrailPiiEntity } from "./type-guardrail-pii-entity.js";

export type GuardrailPiiEntity = {
  /** The type of PII entity. For example, Social Security Number. */
  type: TypeGuardrailPiiEntity;
  /** The configured guardrail action when PII entity is detected. */
  action: ActionAmazonBedrockGuardrailsApi;
  /**
   * The action to take when harmful content is detected in the input. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the content
   * and replace it with identifier tags. NONE – Take no action but return detection information in
   * the trace response.
   */
  inputAction?: InputActionGuardrailPiiEntity;
  /**
   * The action to take when harmful content is detected in the output. Supported values include:
   * BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the content
   * and replace it with identifier tags. NONE – Take no action but return detection information in
   * the trace response.
   */
  outputAction?: OutputActionGuardrailPiiEntity;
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

export const guardrailPiiEntitySchema: Schema<GuardrailPiiEntity> = s.object<GuardrailPiiEntity>(
  {
    type: typeGuardrailPiiEntitySchema,
    action: actionAmazonBedrockGuardrailsApiSchema,
    inputAction: s.optional(s.lazy(() => inputActionGuardrailPiiEntitySchema)),
    outputAction: s.optional(s.lazy(() => outputActionGuardrailPiiEntitySchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
