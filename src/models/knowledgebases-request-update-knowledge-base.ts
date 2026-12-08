import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseConfigurationSchema,
  type KnowledgeBaseConfiguration,
} from "./knowledge-base-configuration.js";
import { metadataConfigurationSchema, type MetadataConfiguration } from "./metadata-configuration.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type KnowledgebasesRequestUpdateKnowledgeBase = {
  /** Specifies a new name for the knowledge base. */
  name: string;
  /** Specifies a new description for the knowledge base. */
  description?: string;
  /**
   * Specifies a different Amazon Resource Name (ARN) of the IAM role with permissions to invoke API
   * operations on the knowledge base.
   */
  roleArn: string;
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  storageConfiguration?: StorageConfiguration;
  /**
   * Specifies up to 30 custom metadata field configurations for a managed knowledge base. The list
   * that you specify replaces the existing configurations. The update removes any configuration
   * that you leave out, and its field is no longer searchable. An empty list removes all
   * configurations. If you don't specify a list, the existing configurations don't change.
   */
  metadataConfigurations?: MetadataConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesRequestUpdateKnowledgeBaseSchema: Schema<KnowledgebasesRequestUpdateKnowledgeBase> =
  s.object<KnowledgebasesRequestUpdateKnowledgeBase>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      roleArn: s.string(),
      knowledgeBaseConfiguration: knowledgeBaseConfigurationSchema,
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
      metadataConfigurations: s.optional(s.array(s.lazy(() => metadataConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
