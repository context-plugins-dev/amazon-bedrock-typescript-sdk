import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGroupExecutorSchema, type ActionGroupExecutor } from "./action-group-executor.js";
import { actionGroupStateSchema, type ActionGroupState } from "./action-group-state.js";
import { apiSchemaSchema, type ApiSchema } from "./api-schema.js";
import { functionSchemaSchema, type FunctionSchema } from "./function-schema.js";
import { parentActionSignatureSchema, type ParentActionSignature } from "./parent-action-signature.js";

export type AgentActionGroup = {
  /** The unique identifier of the agent to which the action group belongs. */
  agentId: string;
  /** The version of the agent to which the action group belongs. */
  agentVersion: string;
  /** The unique identifier of the action group. */
  actionGroupId: string;
  /** The name of the action group. */
  actionGroupName: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The description of the action group. */
  description?: string;
  /** The time at which the action group was created. */
  createdAt: Date;
  /** The time at which the action group was last updated. */
  updatedAt: Date;
  /**
   * If this field is set as AMAZON.UserInput, the agent can request the user for additional
   * information when trying to complete a task. The description, apiSchema, and actionGroupExecutor
   * fields must be blank for this action group. During orchestration, if the agent determines that
   * it needs to invoke an API in an action group, but doesn't have enough information to complete
   * the API request, it will invoke this action group instead and return an Observation reprompting
   * the user for more information.
   */
  parentActionSignature?: ParentActionSignature;
  /**
   * The configuration settings for a computer use action. Computer use is a new Anthropic Claude
   * model capability (in beta) available with Claude 3.7 Sonnet and Claude 3.5 Sonnet v2 only. For
   * more information, see Configure an Amazon Bedrock Agent to complete tasks with computer use
   * tools.
   */
  parentActionGroupSignatureParams?: Record<string, string>;
  /** Exactly one member is set. */
  actionGroupExecutor?: ActionGroupExecutor;
  /** Exactly one member is set. */
  apiSchema?: ApiSchema;
  /** Exactly one member is set. */
  functionSchema?: FunctionSchema;
  /**
   * Specifies whether the action group is available for the agent to invoke or not when sending an
   * InvokeAgent request.
   */
  actionGroupState: ActionGroupState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentActionGroupSchema: Schema<AgentActionGroup> = s.object<AgentActionGroup>(
  {
    agentId: s.string(),
    agentVersion: s.string(),
    actionGroupId: s.string(),
    actionGroupName: s.string(),
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    parentActionSignature: s.optional(s.lazy(() => parentActionSignatureSchema)),
    parentActionGroupSignatureParams: s.optional(s.record(s.string(), s.string())),
    actionGroupExecutor: s.optional(s.lazy(() => actionGroupExecutorSchema)),
    apiSchema: s.optional(s.lazy(() => apiSchemaSchema)),
    functionSchema: s.optional(s.lazy(() => functionSchemaSchema)),
    actionGroupState: actionGroupStateSchema,
  },
  { additionalProperties: s.json() },
);
