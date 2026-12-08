import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockFoundationModelContextEnrichmentConfigurationSchema,
  type BedrockFoundationModelContextEnrichmentConfiguration,
} from "./bedrock-foundation-model-context-enrichment-configuration.js";

export type ContextEnrichmentConfiguration = {
  /**
   * The method used for context enrichment. It must be Amazon Bedrock foundation models.
   *
   * @default "BEDROCK_FOUNDATION_MODEL"
   */
  type?: "BEDROCK_FOUNDATION_MODEL";
  bedrockFoundationModelConfiguration?: BedrockFoundationModelContextEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contextEnrichmentConfigurationSchema: Schema<ContextEnrichmentConfiguration> =
  s.object<ContextEnrichmentConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_FOUNDATION_MODEL"), "BEDROCK_FOUNDATION_MODEL"),
      bedrockFoundationModelConfiguration: s.optional(
        s.lazy(() => bedrockFoundationModelContextEnrichmentConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
