import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveRerankingConfigurationSchema,
  type AgenticRetrieveRerankingConfiguration,
} from "./agentic-retrieve-reranking-configuration.js";
import {
  foundationModelConfigurationSchema,
  type FoundationModelConfiguration,
} from "./foundation-model-configuration.js";
import { foundationModelTypeSchema, type FoundationModelType } from "./foundation-model-type.js";
import {
  rerankingModelTypeAmazonBedrockOperationsApiSchema,
  type RerankingModelTypeAmazonBedrockOperationsApi,
} from "./reranking-model-type-amazon-bedrock-operations-api.js";

export type AgenticRetrieveConfiguration = {
  /**
   * The type of foundation model to use. CUSTOM uses a specified model, MANAGED uses the service
   * default.
   */
  foundationModelType?: FoundationModelType;
  foundationModelConfiguration?: FoundationModelConfiguration;
  /**
   * The type of reranking model to use. CUSTOM uses a specified model, MANAGED uses the service
   * default. If not specified, defaults to MANAGED for managed embedding knowledge bases and NONE
   * for custom embedding knowledge bases.
   */
  rerankingModelType?: RerankingModelTypeAmazonBedrockOperationsApi;
  rerankingConfiguration?: AgenticRetrieveRerankingConfiguration;
  /** The maximum number of agent iterations for retrieval. */
  maxAgentIteration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveConfigurationSchema: Schema<AgenticRetrieveConfiguration> =
  s.object<AgenticRetrieveConfiguration>(
    {
      foundationModelType: s.optional(s.lazy(() => foundationModelTypeSchema)),
      foundationModelConfiguration: s.optional(s.lazy(() => foundationModelConfigurationSchema)),
      rerankingModelType: s.optional(s.lazy(() => rerankingModelTypeAmazonBedrockOperationsApiSchema)),
      rerankingConfiguration: s.optional(s.lazy(() => agenticRetrieveRerankingConfigurationSchema)),
      maxAgentIteration: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
