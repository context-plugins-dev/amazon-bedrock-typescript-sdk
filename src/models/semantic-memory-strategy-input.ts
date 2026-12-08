import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationSchema,
  type BedrockAgentcoreControlRecordExpirySpecification,
} from "./bedrock-agentcore-control-record-expiry-specification.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type SemanticMemoryStrategyInput = {
  /** The name of the semantic memory strategy. */
  name: string;
  /** The description of the semantic memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces associated with the semantic
   * memory strategy.
   */
  namespaces?: string[];
  /** The namespaceTemplates associated with the semantic memory strategy. */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semanticMemoryStrategyInputSchema: Schema<SemanticMemoryStrategyInput> =
  s.object<SemanticMemoryStrategyInput>(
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
