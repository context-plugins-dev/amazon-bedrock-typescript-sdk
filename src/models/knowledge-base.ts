import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseConfigurationSchema,
  type KnowledgeBaseConfiguration,
} from "./knowledge-base-configuration.js";
import { metadataConfigurationSchema, type MetadataConfiguration } from "./metadata-configuration.js";
import {
  statusAmazonBedrockKnowledgeBasesApiSchema,
  type StatusAmazonBedrockKnowledgeBasesApi,
} from "./status-amazon-bedrock-knowledge-bases-api.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type KnowledgeBase = {
  /** The unique identifier of the knowledge base. */
  knowledgeBaseId: string;
  /** The name of the knowledge base. */
  name: string;
  /** The Amazon Resource Name (ARN) of the knowledge base. */
  knowledgeBaseArn: string;
  /** The description of the knowledge base. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the
   * knowledge base.
   */
  roleArn: string;
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  storageConfiguration?: StorageConfiguration;
  /**
   * The status of the knowledge base. The following statuses are possible: CREATING – The knowledge
   * base is being created. ACTIVE – The knowledge base is ready to be queried. DELETING – The
   * knowledge base is being deleted. UPDATING – The knowledge base is being updated. FAILED – The
   * knowledge base API operation failed.
   */
  status: StatusAmazonBedrockKnowledgeBasesApi;
  /** The time the knowledge base was created. */
  createdAt: Date;
  /** The time the knowledge base was last updated. */
  updatedAt: Date;
  /** A list of reasons that the API operation on the knowledge base failed. */
  failureReasons?: string[];
  /**
   * The custom metadata field configurations of the knowledge base. Each configuration specifies
   * whether its field is searchable (ENABLED or DISABLED). If the update fails, the knowledge base
   * status becomes UPDATE_UNSUCCESSFUL, the field configurations revert to their previous values,
   * and failureReasons describes the cause. You can retry the update from UPDATE_UNSUCCESSFUL.
   */
  metadataConfigurations?: MetadataConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseSchema: Schema<KnowledgeBase> = s.object<KnowledgeBase>(
  {
    knowledgeBaseId: s.string(),
    name: s.string(),
    knowledgeBaseArn: s.string(),
    description: s.optional(s.string()),
    roleArn: s.string(),
    knowledgeBaseConfiguration: knowledgeBaseConfigurationSchema,
    storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
    status: statusAmazonBedrockKnowledgeBasesApiSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    failureReasons: s.optional(s.array(s.string())),
    metadataConfigurations: s.optional(s.array(s.lazy(() => metadataConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
