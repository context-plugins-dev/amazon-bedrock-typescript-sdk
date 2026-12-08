import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chunkingConfigurationSchema, type ChunkingConfiguration } from "./chunking-configuration.js";
import {
  contextEnrichmentConfigurationSchema,
  type ContextEnrichmentConfiguration,
} from "./context-enrichment-configuration.js";
import {
  customTransformationConfigurationSchema,
  type CustomTransformationConfiguration,
} from "./custom-transformation-configuration.js";
import { parsingConfigurationSchema, type ParsingConfiguration } from "./parsing-configuration.js";

export type VectorIngestionConfiguration = {
  chunkingConfiguration?: ChunkingConfiguration;
  customTransformationConfiguration?: CustomTransformationConfiguration;
  parsingConfiguration?: ParsingConfiguration;
  contextEnrichmentConfiguration?: ContextEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorIngestionConfigurationSchema: Schema<VectorIngestionConfiguration> =
  s.object<VectorIngestionConfiguration>(
    {
      chunkingConfiguration: s.optional(s.lazy(() => chunkingConfigurationSchema)),
      customTransformationConfiguration: s.optional(s.lazy(() => customTransformationConfigurationSchema)),
      parsingConfiguration: s.optional(s.lazy(() => parsingConfigurationSchema)),
      contextEnrichmentConfiguration: s.optional(s.lazy(() => contextEnrichmentConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
