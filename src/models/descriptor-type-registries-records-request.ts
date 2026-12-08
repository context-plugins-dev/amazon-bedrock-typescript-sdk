import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The descriptor type of the registry record. MCP - Model Context Protocol descriptor for
 * MCP-compatible servers and tools. A2A - Agent-to-Agent protocol descriptor. CUSTOM - Custom
 * descriptor type for resources such as APIs, Lambda functions, or servers not conforming to a
 * standard protocol. AGENT_SKILLS - Agent skills descriptor for defining agent skill definitions.
 */
export const DescriptorTypeRegistriesRecordsRequest = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorTypeRegistriesRecordsRequest =
  | (typeof DescriptorTypeRegistriesRecordsRequest)[keyof typeof DescriptorTypeRegistriesRecordsRequest]
  | (string & {});

export const descriptorTypeRegistriesRecordsRequestSchema: EnumSchema<DescriptorTypeRegistriesRecordsRequest> =
  s.enumOf<DescriptorTypeRegistriesRecordsRequest>(DescriptorTypeRegistriesRecordsRequest);
