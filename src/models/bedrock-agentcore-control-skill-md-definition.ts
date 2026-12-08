import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlSkillMdDefinition = {
  /** The markdown content describing the agent's skills in a human-readable format. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlSkillMdDefinitionSchema: Schema<BedrockAgentcoreControlSkillMdDefinition> =
  s.object<BedrockAgentcoreControlSkillMdDefinition>(
    {
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
