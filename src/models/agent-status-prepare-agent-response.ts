import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the DRAFT version and whether it is ready for use. */
export const AgentStatusPrepareAgentResponse = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatusPrepareAgentResponse =
  | (typeof AgentStatusPrepareAgentResponse)[keyof typeof AgentStatusPrepareAgentResponse]
  | (string & {});

export const agentStatusPrepareAgentResponseSchema: EnumSchema<AgentStatusPrepareAgentResponse> =
  s.enumOf<AgentStatusPrepareAgentResponse>(AgentStatusPrepareAgentResponse);
