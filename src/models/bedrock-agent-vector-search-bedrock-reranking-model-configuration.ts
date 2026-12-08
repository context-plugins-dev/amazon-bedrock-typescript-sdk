import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentVectorSearchBedrockRerankingModelConfiguration = {
  /** The Amazon Resource Name (ARN) of the Amazon Bedrock reranker model. */
  modelArn: string;
  /**
   * Specifies additional model-specific request parameters as key-value pairs that are included in
   * the request to the Amazon Bedrock reranker model.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentVectorSearchBedrockRerankingModelConfigurationSchema: Schema<BedrockAgentVectorSearchBedrockRerankingModelConfiguration> =
  s.object<BedrockAgentVectorSearchBedrockRerankingModelConfiguration>(
    {
      modelArn: s.string(),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
