import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The agent's collaboration role. */
export const AgentCollaborationAgentsRequest = {
  Supervisor: "SUPERVISOR",
  SupervisorRouter: "SUPERVISOR_ROUTER",
  Disabled: "DISABLED",
} as const;
export type AgentCollaborationAgentsRequest =
  | (typeof AgentCollaborationAgentsRequest)[keyof typeof AgentCollaborationAgentsRequest]
  | (string & {});

export const agentCollaborationAgentsRequestSchema: EnumSchema<AgentCollaborationAgentsRequest> =
  s.enumOf<AgentCollaborationAgentsRequest>(AgentCollaborationAgentsRequest);
