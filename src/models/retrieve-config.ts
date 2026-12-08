import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseRetrievalConfigurationSchema,
  type KnowledgeBaseRetrievalConfiguration,
} from "./knowledge-base-retrieval-configuration.js";

export type RetrieveConfig = {
  /** The unique identifier of the knowledge base. */
  knowledgeBaseId: string;
  knowledgeBaseRetrievalConfiguration: KnowledgeBaseRetrievalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveConfigSchema: Schema<RetrieveConfig> = s.object<RetrieveConfig>(
  {
    knowledgeBaseId: s.string(),
    knowledgeBaseRetrievalConfiguration: knowledgeBaseRetrievalConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
