import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedSearchBedrockRerankingModelConfiguration = {
  /** The ARN of the Bedrock reranking model. */
  modelArn: string;
  /** Additional request fields to pass to the reranking model. */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedSearchBedrockRerankingModelConfigurationSchema: Schema<ManagedSearchBedrockRerankingModelConfiguration> =
  s.object<ManagedSearchBedrockRerankingModelConfiguration>(
    {
      modelArn: s.string(),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
