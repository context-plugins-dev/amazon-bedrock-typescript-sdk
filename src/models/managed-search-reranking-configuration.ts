import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedSearchBedrockRerankingConfigurationSchema,
  type ManagedSearchBedrockRerankingConfiguration,
} from "./managed-search-bedrock-reranking-configuration.js";

export type ManagedSearchRerankingConfiguration = {
  /** The type of reranking configuration. @default "BEDROCK_RERANKING_MODEL" */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration?: ManagedSearchBedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedSearchRerankingConfigurationSchema: Schema<ManagedSearchRerankingConfiguration> =
  s.object<ManagedSearchRerankingConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
      bedrockRerankingConfiguration: s.optional(
        s.lazy(() => managedSearchBedrockRerankingConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
