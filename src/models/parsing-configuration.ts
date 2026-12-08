import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationConfigurationSchema,
  type BedrockDataAutomationConfiguration,
} from "./bedrock-data-automation-configuration.js";
import {
  bedrockFoundationModelConfigurationSchema,
  type BedrockFoundationModelConfiguration,
} from "./bedrock-foundation-model-configuration.js";
import { parsingStrategySchema, type ParsingStrategy } from "./parsing-strategy.js";

export type ParsingConfiguration = {
  /**
   * The parsing strategy for the data source. For managed knowledge bases, the strategy that you
   * can select depends on the embedding model that your knowledge base uses: If your knowledge base
   * uses a native multimodal embedding model, specify MULTI_MODAL_EMBEDDINGS. With this strategy,
   * files are sent directly to the embedding model instead of being parsed into text. This is the
   * only strategy that is supported for these knowledge bases. Otherwise, specify SMART_PARSING.
   * For more information, see Customize ingestion for managed knowledge bases.
   */
  parsingStrategy: ParsingStrategy;
  bedrockFoundationModelConfiguration?: BedrockFoundationModelConfiguration;
  bedrockDataAutomationConfiguration?: BedrockDataAutomationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parsingConfigurationSchema: Schema<ParsingConfiguration> = s.object<ParsingConfiguration>(
  {
    parsingStrategy: parsingStrategySchema,
    bedrockFoundationModelConfiguration: s.optional(s.lazy(() => bedrockFoundationModelConfigurationSchema)),
    bedrockDataAutomationConfiguration: s.optional(s.lazy(() => bedrockDataAutomationConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
