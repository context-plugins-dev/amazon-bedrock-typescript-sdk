import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of descriptor associated with this registry record. */
export const DescriptorType = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorType = (typeof DescriptorType)[keyof typeof DescriptorType] | (string & {});

export const descriptorTypeSchema: EnumSchema<DescriptorType> = s.enumOf<DescriptorType>(DescriptorType);
