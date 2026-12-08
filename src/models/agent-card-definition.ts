import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentCardDefinition = {
  /** The schema version of the agent card definition. */
  schemaVersion?: string;
  /** The inline content of the agent card definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCardDefinitionSchema: Schema<AgentCardDefinition> = s.object<AgentCardDefinition>(
  {
    schemaVersion: s.optional(s.string()),
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
