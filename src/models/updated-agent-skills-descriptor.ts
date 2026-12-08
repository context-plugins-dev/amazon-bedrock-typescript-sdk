import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updatedAgentSkillsDescriptorFieldsSchema,
  type UpdatedAgentSkillsDescriptorFields,
} from "./updated-agent-skills-descriptor-fields.js";

export type UpdatedAgentSkillsDescriptor = {
  optionalValue?: UpdatedAgentSkillsDescriptorFields;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedAgentSkillsDescriptorSchema: Schema<UpdatedAgentSkillsDescriptor> =
  s.object<UpdatedAgentSkillsDescriptor>(
    {
      optionalValue: s.optional(s.lazy(() => updatedAgentSkillsDescriptorFieldsSchema)),
    },
    { additionalProperties: s.json() },
  );
