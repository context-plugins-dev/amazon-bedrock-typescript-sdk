import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kendraKnowledgeBaseConfigurationSchema,
  type KendraKnowledgeBaseConfiguration,
} from "./kendra-knowledge-base-configuration.js";
import {
  managedKnowledgeBaseConfigurationSchema,
  type ManagedKnowledgeBaseConfiguration,
} from "./managed-knowledge-base-configuration.js";
import {
  sqlKnowledgeBaseConfigurationSchema,
  type SqlKnowledgeBaseConfiguration,
} from "./sql-knowledge-base-configuration.js";
import {
  typeAmazonBedrockKnowledgeBasesApiSchema,
  type TypeAmazonBedrockKnowledgeBasesApi,
} from "./type-amazon-bedrock-knowledge-bases-api.js";
import {
  vectorKnowledgeBaseConfigurationSchema,
  type VectorKnowledgeBaseConfiguration,
} from "./vector-knowledge-base-configuration.js";

export type KnowledgeBaseConfiguration = {
  /**
   * The type of data that the data source is converted into for the knowledge base. Choose MANAGED
   * to create a managed knowledge base.
   */
  type: TypeAmazonBedrockKnowledgeBasesApi;
  vectorKnowledgeBaseConfiguration?: VectorKnowledgeBaseConfiguration;
  managedKnowledgeBaseConfiguration?: ManagedKnowledgeBaseConfiguration;
  kendraKnowledgeBaseConfiguration?: KendraKnowledgeBaseConfiguration;
  sqlKnowledgeBaseConfiguration?: SqlKnowledgeBaseConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseConfigurationSchema: Schema<KnowledgeBaseConfiguration> =
  s.object<KnowledgeBaseConfiguration>(
    {
      type: typeAmazonBedrockKnowledgeBasesApiSchema,
      vectorKnowledgeBaseConfiguration: s.optional(s.lazy(() => vectorKnowledgeBaseConfigurationSchema)),
      managedKnowledgeBaseConfiguration: s.optional(s.lazy(() => managedKnowledgeBaseConfigurationSchema)),
      kendraKnowledgeBaseConfiguration: s.optional(s.lazy(() => kendraKnowledgeBaseConfigurationSchema)),
      sqlKnowledgeBaseConfiguration: s.optional(s.lazy(() => sqlKnowledgeBaseConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
