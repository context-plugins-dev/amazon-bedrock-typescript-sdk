import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the agent version. */
export const AgentStatusDeleteAgentVersionResponse = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatusDeleteAgentVersionResponse =
  | (typeof AgentStatusDeleteAgentVersionResponse)[keyof typeof AgentStatusDeleteAgentVersionResponse]
  | (string & {});

export const agentStatusDeleteAgentVersionResponseSchema: EnumSchema<AgentStatusDeleteAgentVersionResponse> =
  s.enumOf<AgentStatusDeleteAgentVersionResponse>(AgentStatusDeleteAgentVersionResponse);
