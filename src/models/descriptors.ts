import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { a2ADescriptorSchema, type A2ADescriptor } from "./a2-adescriptor.js";
import { agentSkillsDescriptorSchema, type AgentSkillsDescriptor } from "./agent-skills-descriptor.js";
import { customDescriptorSchema, type CustomDescriptor } from "./custom-descriptor.js";
import { mcpDescriptorSchema, type McpDescriptor } from "./mcp-descriptor.js";

export type Descriptors = {
  mcp?: McpDescriptor;
  a2A?: A2ADescriptor;
  custom?: CustomDescriptor;
  agentSkills?: AgentSkillsDescriptor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const descriptorsSchema: Schema<Descriptors> = s.object<Descriptors>(
  {
    mcp: s.optional(s.lazy(() => mcpDescriptorSchema)),
    a2A: s.optional(s.lazy(() => a2ADescriptorSchema)),
    custom: s.optional(s.lazy(() => customDescriptorSchema)),
    agentSkills: s.optional(s.lazy(() => agentSkillsDescriptorSchema)),
    _keysMap: {
      a2A: "a2a",
    },
  },
  { additionalProperties: s.json() },
);
