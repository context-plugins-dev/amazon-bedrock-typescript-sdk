import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlSkillDefinitionSchema,
  type BedrockAgentcoreControlSkillDefinition,
} from "./bedrock-agentcore-control-skill-definition.js";

export type UpdatedSkillDefinition = {
  optionalValue?: BedrockAgentcoreControlSkillDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedSkillDefinitionSchema: Schema<UpdatedSkillDefinition> = s.object<UpdatedSkillDefinition>(
  {
    optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlSkillDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
