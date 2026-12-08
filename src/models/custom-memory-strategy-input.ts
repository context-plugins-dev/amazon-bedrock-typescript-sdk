import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationSchema,
  type BedrockAgentcoreControlRecordExpirySpecification,
} from "./bedrock-agentcore-control-record-expiry-specification.js";
import {
  customConfigurationInputSchema,
  type CustomConfigurationInput,
} from "./custom-configuration-input.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type CustomMemoryStrategyInput = {
  /** The name of the custom memory strategy. */
  name: string;
  /** The description of the custom memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces associated with the custom
   * memory strategy.
   */
  namespaces?: string[];
  /** The namespaceTemplates associated with the custom memory strategy. */
  namespaceTemplates?: string[];
  /** Exactly one member is set. */
  configuration?: CustomConfigurationInput;
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customMemoryStrategyInputSchema: Schema<CustomMemoryStrategyInput> =
  s.object<CustomMemoryStrategyInput>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      configuration: s.optional(s.lazy(() => customConfigurationInputSchema)),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
      recordExpirySpecification: s.optional(
        s.lazy(() => bedrockAgentcoreControlRecordExpirySpecificationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
