import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The parsing strategy for the data source. For managed knowledge bases, the strategy that you can
 * select depends on the embedding model that your knowledge base uses: If your knowledge base uses
 * a native multimodal embedding model, specify MULTI_MODAL_EMBEDDINGS. With this strategy, files
 * are sent directly to the embedding model instead of being parsed into text. This is the only
 * strategy that is supported for these knowledge bases. Otherwise, specify SMART_PARSING. For more
 * information, see Customize ingestion for managed knowledge bases.
 */
export const ParsingStrategy = {
  BedrockFoundationModel: "BEDROCK_FOUNDATION_MODEL",
  BedrockDataAutomation: "BEDROCK_DATA_AUTOMATION",
  SmartParsing: "SMART_PARSING",
  MultiModalEmbeddings: "MULTI_MODAL_EMBEDDINGS",
} as const;
export type ParsingStrategy = (typeof ParsingStrategy)[keyof typeof ParsingStrategy] | (string & {});

export const parsingStrategySchema: EnumSchema<ParsingStrategy> = s.enumOf<ParsingStrategy>(ParsingStrategy);
