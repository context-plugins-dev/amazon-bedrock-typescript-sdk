import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlAgentCardDefinition = {
  /** The schema version of the agent card based on the A2A protocol specification. */
  schemaVersion?: string;
  /**
   * The JSON content containing the A2A agent card definition, conforming to the A2A protocol
   * specification.
   */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlAgentCardDefinitionSchema: Schema<BedrockAgentcoreControlAgentCardDefinition> =
  s.object<BedrockAgentcoreControlAgentCardDefinition>(
    {
      schemaVersion: s.optional(s.string()),
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
