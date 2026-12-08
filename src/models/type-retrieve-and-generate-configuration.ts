import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of resource that contains your data for retrieving information and generating responses.
 * If you choose to use EXTERNAL_SOURCES, then currently only Claude 3 Sonnet models for knowledge
 * bases are supported.
 */
export const TypeRetrieveAndGenerateConfiguration = {
  KnowledgeBase: "KNOWLEDGE_BASE",
  ExternalSources: "EXTERNAL_SOURCES",
} as const;
export type TypeRetrieveAndGenerateConfiguration =
  | (typeof TypeRetrieveAndGenerateConfiguration)[keyof typeof TypeRetrieveAndGenerateConfiguration]
  | (string & {});

export const typeRetrieveAndGenerateConfigurationSchema: EnumSchema<TypeRetrieveAndGenerateConfiguration> =
  s.enumOf<TypeRetrieveAndGenerateConfiguration>(TypeRetrieveAndGenerateConfiguration);
