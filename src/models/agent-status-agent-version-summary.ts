import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the agent to which the version belongs. */
export const AgentStatusAgentVersionSummary = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatusAgentVersionSummary =
  | (typeof AgentStatusAgentVersionSummary)[keyof typeof AgentStatusAgentVersionSummary]
  | (string & {});

export const agentStatusAgentVersionSummarySchema: EnumSchema<AgentStatusAgentVersionSummary> =
  s.enumOf<AgentStatusAgentVersionSummary>(AgentStatusAgentVersionSummary);
