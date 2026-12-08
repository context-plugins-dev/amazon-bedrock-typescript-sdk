import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The descriptor type of the updated registry record. Possible values are MCP, A2A, CUSTOM, and
 * AGENT_SKILLS.
 */
export const DescriptorTypeUpdateRegistryRecordResponse = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorTypeUpdateRegistryRecordResponse =
  | (typeof DescriptorTypeUpdateRegistryRecordResponse)[keyof typeof DescriptorTypeUpdateRegistryRecordResponse]
  | (string & {});

export const descriptorTypeUpdateRegistryRecordResponseSchema: EnumSchema<DescriptorTypeUpdateRegistryRecordResponse> =
  s.enumOf<DescriptorTypeUpdateRegistryRecordResponse>(DescriptorTypeUpdateRegistryRecordResponse);
