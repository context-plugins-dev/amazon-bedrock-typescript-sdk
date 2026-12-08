import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how the inline collaborator agent handles information across multiple collaborator agents
 * to coordinate a final response. The inline collaborator agent can also be the supervisor.
 */
export const AgentCollaborationAgentsRequestInvokeInlineAgent = {
  Supervisor: "SUPERVISOR",
  SupervisorRouter: "SUPERVISOR_ROUTER",
  Disabled: "DISABLED",
} as const;
export type AgentCollaborationAgentsRequestInvokeInlineAgent =
  | (typeof AgentCollaborationAgentsRequestInvokeInlineAgent)[keyof typeof AgentCollaborationAgentsRequestInvokeInlineAgent]
  | (string & {});

export const agentCollaborationAgentsRequestInvokeInlineAgentSchema: EnumSchema<AgentCollaborationAgentsRequestInvokeInlineAgent> =
  s.enumOf<AgentCollaborationAgentsRequestInvokeInlineAgent>(
    AgentCollaborationAgentsRequestInvokeInlineAgent,
  );
