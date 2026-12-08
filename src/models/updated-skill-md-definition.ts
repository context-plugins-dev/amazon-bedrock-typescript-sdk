import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlSkillMdDefinitionSchema,
  type BedrockAgentcoreControlSkillMdDefinition,
} from "./bedrock-agentcore-control-skill-md-definition.js";

export type UpdatedSkillMdDefinition = {
  optionalValue?: BedrockAgentcoreControlSkillMdDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedSkillMdDefinitionSchema: Schema<UpdatedSkillMdDefinition> =
  s.object<UpdatedSkillMdDefinition>(
    {
      optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlSkillMdDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
