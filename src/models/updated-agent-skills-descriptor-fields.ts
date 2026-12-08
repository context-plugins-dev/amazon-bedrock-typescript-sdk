import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updatedSkillDefinitionSchema, type UpdatedSkillDefinition } from "./updated-skill-definition.js";
import {
  updatedSkillMdDefinitionSchema,
  type UpdatedSkillMdDefinition,
} from "./updated-skill-md-definition.js";

export type UpdatedAgentSkillsDescriptorFields = {
  skillMd?: UpdatedSkillMdDefinition;
  skillDefinition?: UpdatedSkillDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedAgentSkillsDescriptorFieldsSchema: Schema<UpdatedAgentSkillsDescriptorFields> =
  s.object<UpdatedAgentSkillsDescriptorFields>(
    {
      skillMd: s.optional(s.lazy(() => updatedSkillMdDefinitionSchema)),
      skillDefinition: s.optional(s.lazy(() => updatedSkillDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
