import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rerankingMetadataSelectiveModeConfigurationSchema,
  type RerankingMetadataSelectiveModeConfiguration,
} from "./reranking-metadata-selective-mode-configuration.js";
import {
  selectionModeAmazonBedrockEvaluationJobsApiSchema,
  type SelectionModeAmazonBedrockEvaluationJobsApi,
} from "./selection-mode-amazon-bedrock-evaluation-jobs-api.js";

export type MetadataConfigurationForReranking = {
  /**
   * The mode for selecting which metadata fields to include in the reranking process. Valid values
   * are ALL (use all available metadata fields) or SELECTIVE (use only specified fields).
   */
  selectionMode: SelectionModeAmazonBedrockEvaluationJobsApi;
  /** Exactly one member is set. */
  selectiveModeConfiguration?: RerankingMetadataSelectiveModeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataConfigurationForRerankingSchema: Schema<MetadataConfigurationForReranking> =
  s.object<MetadataConfigurationForReranking>(
    {
      selectionMode: selectionModeAmazonBedrockEvaluationJobsApiSchema,
      selectiveModeConfiguration: s.optional(s.lazy(() => rerankingMetadataSelectiveModeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
