import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputActionSchema, type InputAction } from "./input-action.js";
import { outputActionSchema, type OutputAction } from "./output-action.js";
import {
  typeAmazonBedrockGuardrailsApiSchema,
  type TypeAmazonBedrockGuardrailsApi,
} from "./type-amazon-bedrock-guardrails-api.js";

export type GuardrailTopic = {
  /** The name of the topic to deny. */
  name: string;
  /** A definition of the topic to deny. */
  definition: string;
  /**
   * A list of prompts, each of which is an example of a prompt that can be categorized as belonging
   * to the topic.
   */
  examples?: string[];
  /** Specifies to deny the topic. */
  type?: TypeAmazonBedrockGuardrailsApi;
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

export const guardrailTopicSchema: Schema<GuardrailTopic> = s.object<GuardrailTopic>(
  {
    name: s.string(),
    definition: s.string(),
    examples: s.optional(s.array(s.string())),
    type: s.optional(s.lazy(() => typeAmazonBedrockGuardrailsApiSchema)),
    inputAction: s.optional(s.lazy(() => inputActionSchema)),
    outputAction: s.optional(s.lazy(() => outputActionSchema)),
    inputEnabled: s.optional(s.boolean()),
    outputEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
