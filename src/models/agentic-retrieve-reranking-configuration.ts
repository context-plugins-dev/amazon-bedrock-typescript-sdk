import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveBedrockRerankingConfigurationSchema,
  type AgenticRetrieveBedrockRerankingConfiguration,
} from "./agentic-retrieve-bedrock-reranking-configuration.js";

export type AgenticRetrieveRerankingConfiguration = {
  /** The type of reranking configuration. @default "BEDROCK_RERANKING_MODEL" */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration?: AgenticRetrieveBedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveRerankingConfigurationSchema: Schema<AgenticRetrieveRerankingConfiguration> =
  s.object<AgenticRetrieveRerankingConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
      bedrockRerankingConfiguration: s.optional(
        s.lazy(() => agenticRetrieveBedrockRerankingConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
