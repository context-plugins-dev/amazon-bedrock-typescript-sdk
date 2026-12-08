import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data that the data source is converted into for the knowledge base. Choose MANAGED to
 * create a managed knowledge base.
 */
export const TypeAmazonBedrockKnowledgeBasesApi = {
  Vector: "VECTOR",
  Kendra: "KENDRA",
  Sql: "SQL",
  Managed: "MANAGED",
} as const;
export type TypeAmazonBedrockKnowledgeBasesApi =
  | (typeof TypeAmazonBedrockKnowledgeBasesApi)[keyof typeof TypeAmazonBedrockKnowledgeBasesApi]
  | (string & {});

export const typeAmazonBedrockKnowledgeBasesApiSchema: EnumSchema<TypeAmazonBedrockKnowledgeBasesApi> =
  s.enumOf<TypeAmazonBedrockKnowledgeBasesApi>(TypeAmazonBedrockKnowledgeBasesApi);
