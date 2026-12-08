import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The descriptor type of the registry record. Possible values are MCP, A2A, CUSTOM, and
 * AGENT_SKILLS.
 */
export const DescriptorTypeAmazonBedrockRecordsApi = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorTypeAmazonBedrockRecordsApi =
  | (typeof DescriptorTypeAmazonBedrockRecordsApi)[keyof typeof DescriptorTypeAmazonBedrockRecordsApi]
  | (string & {});

export const descriptorTypeAmazonBedrockRecordsApiSchema: EnumSchema<DescriptorTypeAmazonBedrockRecordsApi> =
  s.enumOf<DescriptorTypeAmazonBedrockRecordsApi>(DescriptorTypeAmazonBedrockRecordsApi);
