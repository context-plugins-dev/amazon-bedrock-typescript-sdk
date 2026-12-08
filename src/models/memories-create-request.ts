import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexedKeySchema, type IndexedKey } from "./indexed-key.js";
import { memoryStrategyInputSchema, type MemoryStrategyInput } from "./memory-strategy-input.js";
import { namespaceKeyEntrySchema, type NamespaceKeyEntry } from "./namespace-key-entry.js";
import { streamDeliveryResourcesSchema, type StreamDeliveryResources } from "./stream-delivery-resources.js";

export type MemoriesCreateRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request but does not
   * return an error.
   */
  clientToken?: string;
  /** The name of the memory. The name must be unique within your account. */
  name: string;
  /** The description of the memory. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the memory data. */
  encryptionKeyArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that provides permissions for the memory to
   * access Amazon Web Services services.
   */
  memoryExecutionRoleArn?: string;
  /** The number of days after which memory events expire, between 7 and 3650 days. */
  eventExpiryDuration: number;
  /**
   * The memory strategies to use for this memory. Strategies define how information is extracted,
   * processed, and consolidated.
   */
  memoryStrategies?: MemoryStrategyInput[];
  /** Metadata keys to index for filtering. Once declared, indexed keys cannot be removed. */
  indexedKeys?: IndexedKey[];
  /**
   * The namespace variable key definitions with optional validation rules. Use these namespaceKeys
   * in namespaceTemplates to control namespace hierarchy.
   */
  namespaceKeys?: NamespaceKeyEntry[];
  streamDeliveryResources?: StreamDeliveryResources;
  /**
   * A map of tag keys and values to assign to an AgentCore Memory. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesCreateRequestSchema: Schema<MemoriesCreateRequest> = s.object<MemoriesCreateRequest>(
  {
    clientToken: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    memoryExecutionRoleArn: s.optional(s.string()),
    eventExpiryDuration: s.int(),
    memoryStrategies: s.optional(s.array(s.lazy(() => memoryStrategyInputSchema))),
    indexedKeys: s.optional(s.array(s.lazy(() => indexedKeySchema))),
    namespaceKeys: s.optional(s.array(s.lazy(() => namespaceKeyEntrySchema))),
    streamDeliveryResources: s.optional(s.lazy(() => streamDeliveryResourcesSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
