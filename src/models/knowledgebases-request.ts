import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseConfigurationSchema,
  type KnowledgeBaseConfiguration,
} from "./knowledge-base-configuration.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type KnowledgebasesRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A name for the knowledge base. */
  name: string;
  /** A description of the knowledge base. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the
   * knowledge base.
   */
  roleArn: string;
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  storageConfiguration?: StorageConfiguration;
  /**
   * Specify the key-value pairs for the tags that you want to attach to your knowledge base in this
   * object.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesRequestSchema: Schema<KnowledgebasesRequest> = s.object<KnowledgebasesRequest>(
  {
    clientToken: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    roleArn: s.string(),
    knowledgeBaseConfiguration: knowledgeBaseConfigurationSchema,
    storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
