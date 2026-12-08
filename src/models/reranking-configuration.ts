import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRerankingConfigurationSchema,
  type BedrockRerankingConfiguration,
} from "./bedrock-reranking-configuration.js";

export type RerankingConfiguration = {
  /** The type of reranker that the configurations apply to. @default "BEDROCK_RERANKING_MODEL" */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration: BedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankingConfigurationSchema: Schema<RerankingConfiguration> = s.object<RerankingConfiguration>(
  {
    type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
    bedrockRerankingConfiguration: bedrockRerankingConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
