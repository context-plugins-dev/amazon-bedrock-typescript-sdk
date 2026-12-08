import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeVectorSearchBedrockRerankingModelConfiguration = {
  /** The ARN of the reranker model to use. */
  modelArn: string;
  /**
   * A JSON object whose keys are request fields for the model and whose values are values for those
   * fields.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeVectorSearchBedrockRerankingModelConfigurationSchema: Schema<BedrockAgentRuntimeVectorSearchBedrockRerankingModelConfiguration> =
  s.object<BedrockAgentRuntimeVectorSearchBedrockRerankingModelConfiguration>(
    {
      modelArn: s.string(),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
