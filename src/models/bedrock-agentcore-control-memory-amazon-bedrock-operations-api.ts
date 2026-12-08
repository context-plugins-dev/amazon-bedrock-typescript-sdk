import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexedKeySchema, type IndexedKey } from "./indexed-key.js";
import { memoryStrategySchema, type MemoryStrategy } from "./memory-strategy.js";
import { namespaceKeyEntrySchema, type NamespaceKeyEntry } from "./namespace-key-entry.js";
import {
  statusBedrockAgentcoreControlMemorySchema,
  type StatusBedrockAgentcoreControlMemory,
} from "./status-bedrock-agentcore-control-memory.js";
import { streamDeliveryResourcesSchema, type StreamDeliveryResources } from "./stream-delivery-resources.js";

export type BedrockAgentcoreControlMemoryAmazonBedrockOperationsApi = {
  /** The Amazon Resource Name (ARN) of the memory. */
  arn: string;
  /** The unique identifier of the memory. */
  id: string;
  /** The name of the memory. */
  name: string;
  /** The description of the memory. */
  description?: string;
  /** The ARN of the KMS key used to encrypt the memory. */
  encryptionKeyArn?: string;
  /** The ARN of the IAM role that provides permissions for the memory. */
  memoryExecutionRoleArn?: string;
  /** The number of days after which memory events will expire. */
  eventExpiryDuration: number;
  /** The current status of the memory. */
  status: StatusBedrockAgentcoreControlMemory;
  /** The reason for failure if the memory is in a failed state. */
  failureReason?: string;
  /** The timestamp when the memory was created. */
  createdAt: string;
  /** The timestamp when the memory was last updated. */
  updatedAt: string;
  /** The list of memory strategies associated with this memory. */
  strategies?: MemoryStrategy[];
  /**
   * The indexed metadata keys for this memory. Only indexed keys can be used in metadata filters.
   */
  indexedKeys?: IndexedKey[];
  /**
   * The namespace variable key definitions for this memory. Namespace keys define custom variables
   * used in namespaceTemplates with optional validation rules.
   */
  namespaceKeys?: NamespaceKeyEntry[];
  streamDeliveryResources?: StreamDeliveryResources;
  /**
   * ARN of the resource managing this memory (e.g. a harness). When set, strategy modifications and
   * deletion are only allowed through the managing resource.
   */
  managedByResourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlMemoryAmazonBedrockOperationsApiSchema: Schema<BedrockAgentcoreControlMemoryAmazonBedrockOperationsApi> =
  s.object<BedrockAgentcoreControlMemoryAmazonBedrockOperationsApi>(
    {
      arn: s.string(),
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      memoryExecutionRoleArn: s.optional(s.string()),
      eventExpiryDuration: s.int(),
      status: statusBedrockAgentcoreControlMemorySchema,
      failureReason: s.optional(s.string()),
      createdAt: s.string(),
      updatedAt: s.string(),
      strategies: s.optional(s.array(s.lazy(() => memoryStrategySchema))),
      indexedKeys: s.optional(s.array(s.lazy(() => indexedKeySchema))),
      namespaceKeys: s.optional(s.array(s.lazy(() => namespaceKeyEntrySchema))),
      streamDeliveryResources: s.optional(s.lazy(() => streamDeliveryResourcesSchema)),
      managedByResourceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
