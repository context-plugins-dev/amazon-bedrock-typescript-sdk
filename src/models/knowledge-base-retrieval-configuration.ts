import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseVectorSearchConfigurationSchema,
  type KnowledgeBaseVectorSearchConfiguration,
} from "./knowledge-base-vector-search-configuration.js";

export type KnowledgeBaseRetrievalConfiguration = {
  vectorSearchConfiguration: KnowledgeBaseVectorSearchConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseRetrievalConfigurationSchema: Schema<KnowledgeBaseRetrievalConfiguration> =
  s.object<KnowledgeBaseRetrievalConfiguration>(
    {
      vectorSearchConfiguration: knowledgeBaseVectorSearchConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
