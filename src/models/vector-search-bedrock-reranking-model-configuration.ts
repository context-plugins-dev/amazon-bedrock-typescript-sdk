import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VectorSearchBedrockRerankingModelConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the foundation model to use for reranking. This model
   * processes the query and search results to determine a more relevant ordering.
   */
  modelArn: string;
  /**
   * A list of additional fields to include in the model request during reranking. These fields
   * provide extra context or configuration options specific to the selected foundation model.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorSearchBedrockRerankingModelConfigurationSchema: Schema<VectorSearchBedrockRerankingModelConfiguration> =
  s.object<VectorSearchBedrockRerankingModelConfiguration>(
    {
      modelArn: s.string(),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
