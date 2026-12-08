import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveBedrockRerankingModelConfigurationSchema,
  type AgenticRetrieveBedrockRerankingModelConfiguration,
} from "./agentic-retrieve-bedrock-reranking-model-configuration.js";

export type AgenticRetrieveBedrockRerankingConfiguration = {
  modelConfiguration: AgenticRetrieveBedrockRerankingModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveBedrockRerankingConfigurationSchema: Schema<AgenticRetrieveBedrockRerankingConfiguration> =
  s.object<AgenticRetrieveBedrockRerankingConfiguration>(
    {
      modelConfiguration: agenticRetrieveBedrockRerankingModelConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
