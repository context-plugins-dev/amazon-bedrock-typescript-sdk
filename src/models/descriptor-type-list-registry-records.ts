import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DescriptorTypeListRegistryRecords = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorTypeListRegistryRecords =
  | (typeof DescriptorTypeListRegistryRecords)[keyof typeof DescriptorTypeListRegistryRecords]
  | (string & {});

export const descriptorTypeListRegistryRecordsSchema: EnumSchema<DescriptorTypeListRegistryRecords> =
  s.enumOf<DescriptorTypeListRegistryRecords>(DescriptorTypeListRegistryRecords);
