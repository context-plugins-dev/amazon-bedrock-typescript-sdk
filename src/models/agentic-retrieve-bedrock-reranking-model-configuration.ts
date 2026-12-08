import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveBedrockRerankingModelConfiguration = {
  /** The ARN of the Bedrock reranking model. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveBedrockRerankingModelConfigurationSchema: Schema<AgenticRetrieveBedrockRerankingModelConfiguration> =
  s.object<AgenticRetrieveBedrockRerankingModelConfiguration>(
    {
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
