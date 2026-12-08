import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the memory. */
export const StatusBedrockAgentcoreControlMemory = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Failed: "FAILED",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusBedrockAgentcoreControlMemory =
  | (typeof StatusBedrockAgentcoreControlMemory)[keyof typeof StatusBedrockAgentcoreControlMemory]
  | (string & {});

export const statusBedrockAgentcoreControlMemorySchema: EnumSchema<StatusBedrockAgentcoreControlMemory> =
  s.enumOf<StatusBedrockAgentcoreControlMemory>(StatusBedrockAgentcoreControlMemory);
