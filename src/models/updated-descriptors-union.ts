import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updatedA2ADescriptorSchema, type UpdatedA2ADescriptor } from "./updated-a2-adescriptor.js";
import {
  updatedAgentSkillsDescriptorSchema,
  type UpdatedAgentSkillsDescriptor,
} from "./updated-agent-skills-descriptor.js";
import { updatedCustomDescriptorSchema, type UpdatedCustomDescriptor } from "./updated-custom-descriptor.js";
import { updatedMcpDescriptorSchema, type UpdatedMcpDescriptor } from "./updated-mcp-descriptor.js";

export type UpdatedDescriptorsUnion = {
  mcp?: UpdatedMcpDescriptor;
  a2A?: UpdatedA2ADescriptor;
  custom?: UpdatedCustomDescriptor;
  agentSkills?: UpdatedAgentSkillsDescriptor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedDescriptorsUnionSchema: Schema<UpdatedDescriptorsUnion> =
  s.object<UpdatedDescriptorsUnion>(
    {
      mcp: s.optional(s.lazy(() => updatedMcpDescriptorSchema)),
      a2A: s.optional(s.lazy(() => updatedA2ADescriptorSchema)),
      custom: s.optional(s.lazy(() => updatedCustomDescriptorSchema)),
      agentSkills: s.optional(s.lazy(() => updatedAgentSkillsDescriptorSchema)),
      _keysMap: {
        a2A: "a2a",
      },
    },
    { additionalProperties: s.json() },
  );
