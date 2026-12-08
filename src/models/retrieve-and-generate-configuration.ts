import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalSourcesRetrieveAndGenerateConfigurationSchema,
  type ExternalSourcesRetrieveAndGenerateConfiguration,
} from "./external-sources-retrieve-and-generate-configuration.js";
import {
  knowledgeBaseRetrieveAndGenerateConfigurationSchema,
  type KnowledgeBaseRetrieveAndGenerateConfiguration,
} from "./knowledge-base-retrieve-and-generate-configuration.js";
import {
  typeRetrieveAndGenerateConfigurationSchema,
  type TypeRetrieveAndGenerateConfiguration,
} from "./type-retrieve-and-generate-configuration.js";

export type RetrieveAndGenerateConfiguration = {
  /**
   * The type of resource that contains your data for retrieving information and generating
   * responses. If you choose to use EXTERNAL_SOURCES, then currently only Claude 3 Sonnet models
   * for knowledge bases are supported.
   */
  type: TypeRetrieveAndGenerateConfiguration;
  knowledgeBaseConfiguration?: KnowledgeBaseRetrieveAndGenerateConfiguration;
  externalSourcesConfiguration?: ExternalSourcesRetrieveAndGenerateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateConfigurationSchema: Schema<RetrieveAndGenerateConfiguration> =
  s.object<RetrieveAndGenerateConfiguration>(
    {
      type: typeRetrieveAndGenerateConfigurationSchema,
      knowledgeBaseConfiguration: s.optional(
        s.lazy(() => knowledgeBaseRetrieveAndGenerateConfigurationSchema),
      ),
      externalSourcesConfiguration: s.optional(
        s.lazy(() => externalSourcesRetrieveAndGenerateConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
