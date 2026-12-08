import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGroupInvocationInputSchema,
  type ActionGroupInvocationInput,
} from "./action-group-invocation-input.js";
import {
  agentCollaboratorInvocationInputSchema,
  type AgentCollaboratorInvocationInput,
} from "./agent-collaborator-invocation-input.js";
import {
  codeInterpreterInvocationInputSchema,
  type CodeInterpreterInvocationInput,
} from "./code-interpreter-invocation-input.js";
import { invocationTypeSchema, type InvocationType } from "./invocation-type.js";
import {
  knowledgeBaseLookupInputSchema,
  type KnowledgeBaseLookupInput,
} from "./knowledge-base-lookup-input.js";

export type InvocationInput = {
  /** The unique identifier of the trace. */
  traceId?: string;
  /** Specifies whether the agent is invoking an action group or a knowledge base. */
  invocationType?: InvocationType;
  actionGroupInvocationInput?: ActionGroupInvocationInput;
  knowledgeBaseLookupInput?: KnowledgeBaseLookupInput;
  codeInterpreterInvocationInput?: CodeInterpreterInvocationInput;
  agentCollaboratorInvocationInput?: AgentCollaboratorInvocationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationInputSchema: Schema<InvocationInput> = s.object<InvocationInput>(
  {
    traceId: s.optional(s.string()),
    invocationType: s.optional(s.lazy(() => invocationTypeSchema)),
    actionGroupInvocationInput: s.optional(s.lazy(() => actionGroupInvocationInputSchema)),
    knowledgeBaseLookupInput: s.optional(s.lazy(() => knowledgeBaseLookupInputSchema)),
    codeInterpreterInvocationInput: s.optional(s.lazy(() => codeInterpreterInvocationInputSchema)),
    agentCollaboratorInvocationInput: s.optional(s.lazy(() => agentCollaboratorInvocationInputSchema)),
  },
  { additionalProperties: s.json() },
);
