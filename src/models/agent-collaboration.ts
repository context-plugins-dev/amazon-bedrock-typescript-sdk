import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The agent's collaboration settings. */
export const AgentCollaboration = {
  Supervisor: "SUPERVISOR",
  SupervisorRouter: "SUPERVISOR_ROUTER",
  Disabled: "DISABLED",
} as const;
export type AgentCollaboration = (typeof AgentCollaboration)[keyof typeof AgentCollaboration] | (string & {});

export const agentCollaborationSchema: EnumSchema<AgentCollaboration> =
  s.enumOf<AgentCollaboration>(AgentCollaboration);
