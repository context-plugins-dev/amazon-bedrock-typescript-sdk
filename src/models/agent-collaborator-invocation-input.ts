import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaboratorInputPayloadSchema,
  type AgentCollaboratorInputPayload,
} from "./agent-collaborator-input-payload.js";

export type AgentCollaboratorInvocationInput = {
  /** The collaborator's name. */
  agentCollaboratorName?: string;
  /** The collaborator's alias ARN. */
  agentCollaboratorAliasArn?: string;
  input?: AgentCollaboratorInputPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorInvocationInputSchema: Schema<AgentCollaboratorInvocationInput> =
  s.object<AgentCollaboratorInvocationInput>(
    {
      agentCollaboratorName: s.optional(s.string()),
      agentCollaboratorAliasArn: s.optional(s.string()),
      input: s.optional(s.lazy(() => agentCollaboratorInputPayloadSchema)),
    },
    { additionalProperties: s.json() },
  );
