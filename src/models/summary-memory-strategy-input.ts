import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationSchema,
  type BedrockAgentcoreControlRecordExpirySpecification,
} from "./bedrock-agentcore-control-record-expiry-specification.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type SummaryMemoryStrategyInput = {
  /** The name of the summary memory strategy. */
  name: string;
  /** The description of the summary memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces associated with the summary
   * memory strategy.
   */
  namespaces?: string[];
  /** The namespaceTemplates associated with the summary memory strategy. */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryMemoryStrategyInputSchema: Schema<SummaryMemoryStrategyInput> =
  s.object<SummaryMemoryStrategyInput>(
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
