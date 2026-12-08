import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseRetrieverConfigurationSchema,
  type KnowledgeBaseRetrieverConfiguration,
} from "./knowledge-base-retriever-configuration.js";

/** Exactly one member is set. */
export type RetrieverConfiguration = {
  knowledgeBase?: KnowledgeBaseRetrieverConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieverConfigurationSchema: Schema<RetrieverConfiguration> = s.object<RetrieverConfiguration>(
  {
    knowledgeBase: s.optional(s.lazy(() => knowledgeBaseRetrieverConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
