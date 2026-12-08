import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationSchema,
  type BedrockAgentcoreControlRecordExpirySpecification,
} from "./bedrock-agentcore-control-record-expiry-specification.js";
import {
  episodicReflectionConfigurationInputSchema,
  type EpisodicReflectionConfigurationInput,
} from "./episodic-reflection-configuration-input.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type EpisodicMemoryStrategyInput = {
  /** The name of the episodic memory strategy. */
  name: string;
  /** The description of the episodic memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces for which to create
   * episodes.
   */
  namespaces?: string[];
  /** The namespaceTemplates for which to create episodes. */
  namespaceTemplates?: string[];
  reflectionConfiguration?: EpisodicReflectionConfigurationInput;
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicMemoryStrategyInputSchema: Schema<EpisodicMemoryStrategyInput> =
  s.object<EpisodicMemoryStrategyInput>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      reflectionConfiguration: s.optional(s.lazy(() => episodicReflectionConfigurationInputSchema)),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
      recordExpirySpecification: s.optional(
        s.lazy(() => bedrockAgentcoreControlRecordExpirySpecificationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
