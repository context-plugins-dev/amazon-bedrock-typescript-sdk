import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlAgentCardDefinitionSchema,
  type BedrockAgentcoreControlAgentCardDefinition,
} from "./bedrock-agentcore-control-agent-card-definition.js";

export type BedrockAgentcoreControlA2ADescriptor = {
  agentCard?: BedrockAgentcoreControlAgentCardDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlA2ADescriptorSchema: Schema<BedrockAgentcoreControlA2ADescriptor> =
  s.object<BedrockAgentcoreControlA2ADescriptor>(
    {
      agentCard: s.optional(s.lazy(() => bedrockAgentcoreControlAgentCardDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
