import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentCollaboratorSchema, type AgentCollaborator } from "./agent-collaborator.js";

export type AssociateAgentCollaboratorResponse = {
  agentCollaborator: AgentCollaborator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAgentCollaboratorResponseSchema: Schema<AssociateAgentCollaboratorResponse> =
  s.object<AssociateAgentCollaboratorResponse>(
    {
      agentCollaborator: agentCollaboratorSchema,
    },
    { additionalProperties: s.json() },
  );
