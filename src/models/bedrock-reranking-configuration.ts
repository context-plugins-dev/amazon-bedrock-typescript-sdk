import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRerankingModelConfigurationSchema,
  type BedrockRerankingModelConfiguration,
} from "./bedrock-reranking-model-configuration.js";

export type BedrockRerankingConfiguration = {
  /** The number of results to return after reranking. */
  numberOfResults?: number;
  modelConfiguration: BedrockRerankingModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRerankingConfigurationSchema: Schema<BedrockRerankingConfiguration> =
  s.object<BedrockRerankingConfiguration>(
    {
      numberOfResults: s.optional(s.int()),
      modelConfiguration: bedrockRerankingModelConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
