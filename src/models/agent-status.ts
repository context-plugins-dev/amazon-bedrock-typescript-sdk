import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the agent and whether it is ready for use. The following statuses are possible:
 * CREATING – The agent is being created. PREPARING – The agent is being prepared. PREPARED – The
 * agent is prepared and ready to be invoked. NOT_PREPARED – The agent has been created but not yet
 * prepared. FAILED – The agent API operation failed. UPDATING – The agent is being updated.
 * DELETING – The agent is being deleted.
 */
export const AgentStatus = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatus = (typeof AgentStatus)[keyof typeof AgentStatus] | (string & {});

export const agentStatusSchema: EnumSchema<AgentStatus> = s.enumOf<AgentStatus>(AgentStatus);
