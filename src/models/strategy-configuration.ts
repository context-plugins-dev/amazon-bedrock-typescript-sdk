import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consolidationConfigurationSchema,
  type ConsolidationConfiguration,
} from "./consolidation-configuration.js";
import { extractionConfigurationSchema, type ExtractionConfiguration } from "./extraction-configuration.js";
import { reflectionConfigurationSchema, type ReflectionConfiguration } from "./reflection-configuration.js";
import {
  selfManagedConfigurationSchema,
  type SelfManagedConfiguration,
} from "./self-managed-configuration.js";
import {
  typeAmazonBedrockMemoriesApiSchema,
  type TypeAmazonBedrockMemoriesApi,
} from "./type-amazon-bedrock-memories-api.js";

export type StrategyConfiguration = {
  /** The type of override for the strategy configuration. */
  type?: TypeAmazonBedrockMemoriesApi;
  /** Exactly one member is set. */
  extraction?: ExtractionConfiguration;
  /** Exactly one member is set. */
  consolidation?: ConsolidationConfiguration;
  /** Exactly one member is set. */
  reflection?: ReflectionConfiguration;
  selfManagedConfiguration?: SelfManagedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const strategyConfigurationSchema: Schema<StrategyConfiguration> = s.object<StrategyConfiguration>(
  {
    type: s.optional(s.lazy(() => typeAmazonBedrockMemoriesApiSchema)),
    extraction: s.optional(s.lazy(() => extractionConfigurationSchema)),
    consolidation: s.optional(s.lazy(() => consolidationConfigurationSchema)),
    reflection: s.optional(s.lazy(() => reflectionConfigurationSchema)),
    selfManagedConfiguration: s.optional(s.lazy(() => selfManagedConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
