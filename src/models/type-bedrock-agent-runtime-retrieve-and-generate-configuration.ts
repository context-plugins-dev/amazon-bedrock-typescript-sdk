import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of resource that contains your data for retrieving information and generating responses.
 * If you choose to use EXTERNAL_SOURCES, then currently only Anthropic Claude 3 Sonnet models for
 * knowledge bases are supported.
 */
export const TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration = {
  KnowledgeBase: "KNOWLEDGE_BASE",
  ExternalSources: "EXTERNAL_SOURCES",
} as const;
export type TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration =
  | (typeof TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration)[keyof typeof TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration]
  | (string & {});

export const typeBedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema: EnumSchema<TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration> =
  s.enumOf<TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration>(
    TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration,
  );
