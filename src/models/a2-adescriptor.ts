import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentCardDefinitionSchema, type AgentCardDefinition } from "./agent-card-definition.js";

export type A2ADescriptor = {
  agentCard: AgentCardDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const a2ADescriptorSchema: Schema<A2ADescriptor> = s.object<A2ADescriptor>(
  {
    agentCard: agentCardDefinitionSchema,
  },
  { additionalProperties: s.json() },
);
