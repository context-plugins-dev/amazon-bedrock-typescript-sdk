import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlSkillDefinition = {
  /** The version of the skill definition schema. */
  schemaVersion?: string;
  /** The JSON content containing the structured skill definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlSkillDefinitionSchema: Schema<BedrockAgentcoreControlSkillDefinition> =
  s.object<BedrockAgentcoreControlSkillDefinition>(
    {
      schemaVersion: s.optional(s.string()),
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
