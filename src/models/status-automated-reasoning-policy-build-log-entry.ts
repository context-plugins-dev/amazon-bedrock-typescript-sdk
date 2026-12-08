import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the build step (e.g., SUCCESS, FAILED, IN_PROGRESS). */
export const StatusAutomatedReasoningPolicyBuildLogEntry = {
  Applied: "APPLIED",
  Failed: "FAILED",
} as const;
export type StatusAutomatedReasoningPolicyBuildLogEntry =
  | (typeof StatusAutomatedReasoningPolicyBuildLogEntry)[keyof typeof StatusAutomatedReasoningPolicyBuildLogEntry]
  | (string & {});

export const statusAutomatedReasoningPolicyBuildLogEntrySchema: EnumSchema<StatusAutomatedReasoningPolicyBuildLogEntry> =
  s.enumOf<StatusAutomatedReasoningPolicyBuildLogEntry>(StatusAutomatedReasoningPolicyBuildLogEntry);
