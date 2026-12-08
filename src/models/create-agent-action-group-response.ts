import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentActionGroupSchema, type AgentActionGroup } from "./agent-action-group.js";

export type CreateAgentActionGroupResponse = {
  agentActionGroup: AgentActionGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAgentActionGroupResponseSchema: Schema<CreateAgentActionGroupResponse> =
  s.object<CreateAgentActionGroupResponse>(
    {
      agentActionGroup: agentActionGroupSchema,
    },
    { additionalProperties: s.json() },
  );
