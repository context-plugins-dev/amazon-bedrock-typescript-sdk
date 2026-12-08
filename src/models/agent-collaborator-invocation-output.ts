import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaboratorOutputPayloadSchema,
  type AgentCollaboratorOutputPayload,
} from "./agent-collaborator-output-payload.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type AgentCollaboratorInvocationOutput = {
  /** The output's agent collaborator name. */
  agentCollaboratorName?: string;
  /** The output's agent collaborator alias ARN. */
  agentCollaboratorAliasArn?: string;
  output?: AgentCollaboratorOutputPayload;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorInvocationOutputSchema: Schema<AgentCollaboratorInvocationOutput> =
  s.object<AgentCollaboratorInvocationOutput>(
    {
      agentCollaboratorName: s.optional(s.string()),
      agentCollaboratorAliasArn: s.optional(s.string()),
      output: s.optional(s.lazy(() => agentCollaboratorOutputPayloadSchema)),
      metadata: s.optional(s.lazy(() => metadataSchema)),
    },
    { additionalProperties: s.json() },
  );
