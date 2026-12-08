import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGroupInvocationOutputSchema,
  type ActionGroupInvocationOutput,
} from "./action-group-invocation-output.js";
import {
  agentCollaboratorInvocationOutputSchema,
  type AgentCollaboratorInvocationOutput,
} from "./agent-collaborator-invocation-output.js";
import {
  codeInterpreterInvocationOutputSchema,
  type CodeInterpreterInvocationOutput,
} from "./code-interpreter-invocation-output.js";
import { finalResponseSchema, type FinalResponse } from "./final-response.js";
import {
  knowledgeBaseLookupOutputSchema,
  type KnowledgeBaseLookupOutput,
} from "./knowledge-base-lookup-output.js";
import { repromptResponseSchema, type RepromptResponse } from "./reprompt-response.js";
import { typeObservationSchema, type TypeObservation } from "./type-observation.js";

export type Observation = {
  /** The unique identifier of the trace. */
  traceId?: string;
  /**
   * Specifies what kind of information the agent returns in the observation. The following values
   * are possible. ACTION_GROUP – The agent returns the result of an action group. KNOWLEDGE_BASE –
   * The agent returns information from a knowledge base. FINISH – The agent returns a final
   * response to the user with no follow-up. ASK_USER – The agent asks the user a question. REPROMPT
   * – The agent prompts the user again for the same information.
   */
  type?: TypeObservation;
  actionGroupInvocationOutput?: ActionGroupInvocationOutput;
  agentCollaboratorInvocationOutput?: AgentCollaboratorInvocationOutput;
  knowledgeBaseLookupOutput?: KnowledgeBaseLookupOutput;
  finalResponse?: FinalResponse;
  repromptResponse?: RepromptResponse;
  codeInterpreterInvocationOutput?: CodeInterpreterInvocationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const observationSchema: Schema<Observation> = s.object<Observation>(
  {
    traceId: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeObservationSchema)),
    actionGroupInvocationOutput: s.optional(s.lazy(() => actionGroupInvocationOutputSchema)),
    agentCollaboratorInvocationOutput: s.optional(s.lazy(() => agentCollaboratorInvocationOutputSchema)),
    knowledgeBaseLookupOutput: s.optional(s.lazy(() => knowledgeBaseLookupOutputSchema)),
    finalResponse: s.optional(s.lazy(() => finalResponseSchema)),
    repromptResponse: s.optional(s.lazy(() => repromptResponseSchema)),
    codeInterpreterInvocationOutput: s.optional(s.lazy(() => codeInterpreterInvocationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
