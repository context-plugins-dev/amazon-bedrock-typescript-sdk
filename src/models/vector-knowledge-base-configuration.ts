import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  embeddingModelConfigurationSchema,
  type EmbeddingModelConfiguration,
} from "./embedding-model-configuration.js";
import {
  supplementalDataStorageConfigurationSchema,
  type SupplementalDataStorageConfiguration,
} from "./supplemental-data-storage-configuration.js";

export type VectorKnowledgeBaseConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the model used to create vector embeddings for the knowledge
   * base.
   */
  embeddingModelArn: string;
  embeddingModelConfiguration?: EmbeddingModelConfiguration;
  supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorKnowledgeBaseConfigurationSchema: Schema<VectorKnowledgeBaseConfiguration> =
  s.object<VectorKnowledgeBaseConfiguration>(
    {
      embeddingModelArn: s.string(),
      embeddingModelConfiguration: s.optional(s.lazy(() => embeddingModelConfigurationSchema)),
      supplementalDataStorageConfiguration: s.optional(
        s.lazy(() => supplementalDataStorageConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
