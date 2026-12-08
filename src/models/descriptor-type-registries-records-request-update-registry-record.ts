import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated descriptor type for the registry record. Changing the descriptor type may require
 * updating the descriptors field to match the new type's schema requirements.
 */
export const DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord = {
  Mcp: "MCP",
  A2A: "A2A",
  Custom: "CUSTOM",
  AgentSkills: "AGENT_SKILLS",
} as const;
export type DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord =
  | (typeof DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord)[keyof typeof DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord]
  | (string & {});

export const descriptorTypeRegistriesRecordsRequestUpdateRegistryRecordSchema: EnumSchema<DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord> =
  s.enumOf<DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord>(
    DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord,
  );
