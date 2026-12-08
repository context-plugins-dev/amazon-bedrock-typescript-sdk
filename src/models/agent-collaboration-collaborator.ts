import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how the inline supervisor agent handles information across multiple collaborator agents
 * to coordinate a final response.
 */
export const AgentCollaborationCollaborator = {
  Supervisor: "SUPERVISOR",
  SupervisorRouter: "SUPERVISOR_ROUTER",
  Disabled: "DISABLED",
} as const;
export type AgentCollaborationCollaborator =
  | (typeof AgentCollaborationCollaborator)[keyof typeof AgentCollaborationCollaborator]
  | (string & {});

export const agentCollaborationCollaboratorSchema: EnumSchema<AgentCollaborationCollaborator> =
  s.enumOf<AgentCollaborationCollaborator>(AgentCollaborationCollaborator);
