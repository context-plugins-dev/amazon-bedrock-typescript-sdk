import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generationConfigurationSchema, type GenerationConfiguration } from "./generation-configuration.js";
import {
  knowledgeBaseRetrievalConfigurationSchema,
  type KnowledgeBaseRetrievalConfiguration,
} from "./knowledge-base-retrieval-configuration.js";
import {
  orchestrationConfigurationSchema,
  type OrchestrationConfiguration,
} from "./orchestration-configuration.js";

export type KnowledgeBaseRetrieveAndGenerateConfiguration = {
  /** The unique identifier of the knowledge base. */
  knowledgeBaseId: string;
  /**
   * The Amazon Resource Name (ARN) of the foundation model or inference profile used to generate
   * responses.
   */
  modelArn: string;
  retrievalConfiguration?: KnowledgeBaseRetrievalConfiguration;
  generationConfiguration?: GenerationConfiguration;
  orchestrationConfiguration?: OrchestrationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseRetrieveAndGenerateConfigurationSchema: Schema<KnowledgeBaseRetrieveAndGenerateConfiguration> =
  s.object<KnowledgeBaseRetrieveAndGenerateConfiguration>(
    {
      knowledgeBaseId: s.string(),
      modelArn: s.string(),
      retrievalConfiguration: s.optional(s.lazy(() => knowledgeBaseRetrievalConfigurationSchema)),
      generationConfiguration: s.optional(s.lazy(() => generationConfigurationSchema)),
      orchestrationConfiguration: s.optional(s.lazy(() => orchestrationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
