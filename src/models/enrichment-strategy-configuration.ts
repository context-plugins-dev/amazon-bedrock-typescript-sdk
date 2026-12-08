import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnrichmentStrategyConfiguration = {
  /** The method used for the context enrichment strategy. @default "CHUNK_ENTITY_EXTRACTION" */
  method?: "CHUNK_ENTITY_EXTRACTION";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentStrategyConfigurationSchema: Schema<EnrichmentStrategyConfiguration> =
  s.object<EnrichmentStrategyConfiguration>(
    {
      method: s.defaulted(s.literal("CHUNK_ENTITY_EXTRACTION"), "CHUNK_ENTITY_EXTRACTION"),
    },
    { additionalProperties: s.json() },
  );
