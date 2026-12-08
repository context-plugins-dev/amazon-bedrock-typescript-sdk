import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { skillDefinitionSchema, type SkillDefinition } from "./skill-definition.js";
import { skillMdDefinitionSchema, type SkillMdDefinition } from "./skill-md-definition.js";

export type AgentSkillsDescriptor = {
  skillMd: SkillMdDefinition;
  skillDefinition?: SkillDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentSkillsDescriptorSchema: Schema<AgentSkillsDescriptor> = s.object<AgentSkillsDescriptor>(
  {
    skillMd: skillMdDefinitionSchema,
    skillDefinition: s.optional(s.lazy(() => skillDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
