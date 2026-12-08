import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the AgentCore Memory resource deletion. */
export const StatusDeleteMemoryOutput = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Failed: "FAILED",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusDeleteMemoryOutput =
  | (typeof StatusDeleteMemoryOutput)[keyof typeof StatusDeleteMemoryOutput]
  | (string & {});

export const statusDeleteMemoryOutputSchema: EnumSchema<StatusDeleteMemoryOutput> =
  s.enumOf<StatusDeleteMemoryOutput>(StatusDeleteMemoryOutput);
