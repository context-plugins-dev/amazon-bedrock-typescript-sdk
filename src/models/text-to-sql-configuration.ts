import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  textToSqlKnowledgeBaseConfigurationSchema,
  type TextToSqlKnowledgeBaseConfiguration,
} from "./text-to-sql-knowledge-base-configuration.js";

export type TextToSqlConfiguration = {
  /** The type of resource to use in transformation. @default "KNOWLEDGE_BASE" */
  type?: "KNOWLEDGE_BASE";
  knowledgeBaseConfiguration?: TextToSqlKnowledgeBaseConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textToSqlConfigurationSchema: Schema<TextToSqlConfiguration> = s.object<TextToSqlConfiguration>(
  {
    type: s.defaulted(s.literal("KNOWLEDGE_BASE"), "KNOWLEDGE_BASE"),
    knowledgeBaseConfiguration: s.optional(s.lazy(() => textToSqlKnowledgeBaseConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
