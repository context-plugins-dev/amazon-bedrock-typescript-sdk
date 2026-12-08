import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentActionGroupSchema, type AgentActionGroup } from "./agent-action-group.js";

export type UpdateAgentActionGroupResponse = {
  agentActionGroup: AgentActionGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentActionGroupResponseSchema: Schema<UpdateAgentActionGroupResponse> =
  s.object<UpdateAgentActionGroupResponse>(
    {
      agentActionGroup: agentActionGroupSchema,
    },
    { additionalProperties: s.json() },
  );
