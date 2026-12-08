import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexedKeySchema, type IndexedKey } from "./indexed-key.js";
import { modifyMemoryStrategiesSchema, type ModifyMemoryStrategies } from "./modify-memory-strategies.js";
import { namespaceKeyEntrySchema, type NamespaceKeyEntry } from "./namespace-key-entry.js";
import { streamDeliveryResourcesSchema, type StreamDeliveryResources } from "./stream-delivery-resources.js";

export type MemoriesUpdateRequest = {
  /**
   * A client token is used for keeping track of idempotent requests. It can contain a session id
   * which can be around 250 chars, combined with a unique Amazon Web Services identifier.
   */
  clientToken?: string;
  /** The updated description of the AgentCore Memory resource. */
  description?: string;
  /** The number of days after which memory events expire, between 7 and 3650 days. */
  eventExpiryDuration?: number;
  /** The ARN of the IAM role that provides permissions for the AgentCore Memory resource. */
  memoryExecutionRoleArn?: string;
  memoryStrategies?: ModifyMemoryStrategies;
  /** Additional metadata keys to index. Previously indexed keys cannot be removed. */
  addIndexedKeys?: IndexedKey[];
  /**
   * The namespace variable key definitions with validation rules for this memory. This value fully
   * replaces the existing set — any key you omit is removed. Any referenced namespaceKey omission
   * will throw ValidationException.
   */
  namespaceKeys?: NamespaceKeyEntry[];
  streamDeliveryResources?: StreamDeliveryResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesUpdateRequestSchema: Schema<MemoriesUpdateRequest> = s.object<MemoriesUpdateRequest>(
  {
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    eventExpiryDuration: s.optional(s.int()),
    memoryExecutionRoleArn: s.optional(s.string()),
    memoryStrategies: s.optional(s.lazy(() => modifyMemoryStrategiesSchema)),
    addIndexedKeys: s.optional(s.array(s.lazy(() => indexedKeySchema))),
    namespaceKeys: s.optional(s.array(s.lazy(() => namespaceKeyEntrySchema))),
    streamDeliveryResources: s.optional(s.lazy(() => streamDeliveryResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
