import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the alias of the agent and whether it is ready for use. The following statuses are
 * possible: CREATING – The agent alias is being created. PREPARED – The agent alias is finished
 * being created or updated and is ready to be invoked. FAILED – The agent alias API operation
 * failed. UPDATING – The agent alias is being updated. DELETING – The agent alias is being deleted.
 * DISSOCIATED - The agent alias has no version associated with it.
 */
export const AgentAliasStatus = {
  Creating: "CREATING",
  Prepared: "PREPARED",
  Failed: "FAILED",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Dissociated: "DISSOCIATED",
} as const;
export type AgentAliasStatus = (typeof AgentAliasStatus)[keyof typeof AgentAliasStatus] | (string & {});

export const agentAliasStatusSchema: EnumSchema<AgentAliasStatus> =
  s.enumOf<AgentAliasStatus>(AgentAliasStatus);
