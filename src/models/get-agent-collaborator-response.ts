import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentCollaboratorSchema, type AgentCollaborator } from "./agent-collaborator.js";

export type GetAgentCollaboratorResponse = {
  agentCollaborator: AgentCollaborator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentCollaboratorResponseSchema: Schema<GetAgentCollaboratorResponse> =
  s.object<GetAgentCollaboratorResponse>(
    {
      agentCollaborator: agentCollaboratorSchema,
    },
    { additionalProperties: s.json() },
  );
