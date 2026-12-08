import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRecordExpirySpecificationAmazonBedrockOperationsApiSchema,
  type BedrockAgentcoreControlRecordExpirySpecificationAmazonBedrockOperationsApi,
} from "./bedrock-agentcore-control-record-expiry-specification-amazon-bedrock-operations-api.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";
import {
  modifyStrategyConfigurationSchema,
  type ModifyStrategyConfiguration,
} from "./modify-strategy-configuration.js";

export type ModifyMemoryStrategyInput = {
  /** The unique identifier of the memory strategy to modify. */
  memoryStrategyId: string;
  /** The updated description of the memory strategy. */
  description?: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The updated namespaces for the memory
   * strategy.
   */
  namespaces?: string[];
  /** The updated namespaceTemplates for the memory strategy. */
  namespaceTemplates?: string[];
  configuration?: ModifyStrategyConfiguration;
  memoryRecordSchema?: MemoryRecordSchema;
  /** Exactly one member is set. */
  recordExpirySpecification?: BedrockAgentcoreControlRecordExpirySpecificationAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyMemoryStrategyInputSchema: Schema<ModifyMemoryStrategyInput> =
  s.object<ModifyMemoryStrategyInput>(
    {
      memoryStrategyId: s.string(),
      description: s.optional(s.string()),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      configuration: s.optional(s.lazy(() => modifyStrategyConfigurationSchema)),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
      recordExpirySpecification: s.optional(
        s.lazy(() => bedrockAgentcoreControlRecordExpirySpecificationAmazonBedrockOperationsApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
