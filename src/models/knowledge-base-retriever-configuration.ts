import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalOverridesSchema, type RetrievalOverrides } from "./retrieval-overrides.js";

export type KnowledgeBaseRetrieverConfiguration = {
  /** The unique identifier of the knowledge base. */
  knowledgeBaseId: string;
  retrievalOverrides?: RetrievalOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseRetrieverConfigurationSchema: Schema<KnowledgeBaseRetrieverConfiguration> =
  s.object<KnowledgeBaseRetrieverConfiguration>(
    {
      knowledgeBaseId: s.string(),
      retrievalOverrides: s.optional(s.lazy(() => retrievalOverridesSchema)),
    },
    { additionalProperties: s.json() },
  );
