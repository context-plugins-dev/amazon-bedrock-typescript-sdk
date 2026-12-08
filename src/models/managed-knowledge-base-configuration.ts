import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  embeddingModelConfigurationSchema,
  type EmbeddingModelConfiguration,
} from "./embedding-model-configuration.js";
import { embeddingModelTypeSchema, type EmbeddingModelType } from "./embedding-model-type.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  supplementalDataStorageConfigurationSchema,
  type SupplementalDataStorageConfiguration,
} from "./supplemental-data-storage-configuration.js";

export type ManagedKnowledgeBaseConfiguration = {
  /**
   * Choose CUSTOM to provide your own Bedrock embedding model ARN. Choose MANAGED to use a
   * service-managed embedding model.
   */
  embeddingModelType?: EmbeddingModelType;
  /** The ARN for the embeddings model. */
  embeddingModelArn?: string;
  embeddingModelConfiguration?: EmbeddingModelConfiguration;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedKnowledgeBaseConfigurationSchema: Schema<ManagedKnowledgeBaseConfiguration> =
  s.object<ManagedKnowledgeBaseConfiguration>(
    {
      embeddingModelType: s.optional(s.lazy(() => embeddingModelTypeSchema)),
      embeddingModelArn: s.optional(s.string()),
      embeddingModelConfiguration: s.optional(s.lazy(() => embeddingModelConfigurationSchema)),
      serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
      supplementalDataStorageConfiguration: s.optional(
        s.lazy(() => supplementalDataStorageConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
