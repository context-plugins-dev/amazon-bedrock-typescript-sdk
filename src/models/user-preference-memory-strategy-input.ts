import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationSchema,
  type BedrockAgentcoreControlRecordExpirySpecification,
} from "./bedrock-agentcore-control-record-expiry-specification.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type UserPreferenceMemoryStrategyInput = {
  /** The name of the user preference memory strategy. */
  name: string;
  /** The description of the user preference memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces associated with the user
   * preference memory strategy.
   */
  namespaces?: string[];
  /** The namespaceTemplates associated with the user preference memory strategy. */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPreferenceMemoryStrategyInputSchema: Schema<UserPreferenceMemoryStrategyInput> =
  s.object<UserPreferenceMemoryStrategyInput>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
      recordExpirySpecification: s.optional(
        s.lazy(() => bedrockAgentcoreControlRecordExpirySpecificationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
