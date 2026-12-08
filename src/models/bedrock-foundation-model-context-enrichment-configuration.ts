import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrichmentStrategyConfigurationSchema,
  type EnrichmentStrategyConfiguration,
} from "./enrichment-strategy-configuration.js";

export type BedrockFoundationModelContextEnrichmentConfiguration = {
  enrichmentStrategyConfiguration: EnrichmentStrategyConfiguration;
  /**
   * The Amazon Resource Name (ARN) of the model used to create vector embeddings for the knowledge
   * base.
   */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockFoundationModelContextEnrichmentConfigurationSchema: Schema<BedrockFoundationModelContextEnrichmentConfiguration> =
  s.object<BedrockFoundationModelContextEnrichmentConfiguration>(
    {
      enrichmentStrategyConfiguration: enrichmentStrategyConfigurationSchema,
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
