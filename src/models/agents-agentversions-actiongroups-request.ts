import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGroupExecutorSchema, type ActionGroupExecutor } from "./action-group-executor.js";
import { actionGroupStateSchema, type ActionGroupState } from "./action-group-state.js";
import { apiSchemaSchema, type ApiSchema } from "./api-schema.js";
import { functionSchemaSchema, type FunctionSchema } from "./function-schema.js";
import {
  parentActionGroupSignatureSchema,
  type ParentActionGroupSignature,
} from "./parent-action-group-signature.js";

export type AgentsAgentversionsActiongroupsRequest = {
  /** The name to give the action group. */
  actionGroupName: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A description of the action group. */
  description?: string;
  /**
   * Specify a built-in or computer use action for this action group. If you specify a value, you
   * must leave the description, apiSchema, and actionGroupExecutor fields empty for this action
   * group. To allow your agent to request the user for additional information when trying to
   * complete a task, set this field to AMAZON.UserInput. To allow your agent to generate, run, and
   * troubleshoot code when trying to complete a task, set this field to AMAZON.CodeInterpreter. To
   * allow your agent to use an Anthropic computer use tool, specify one of the following values.
   * Computer use is a new Anthropic Claude mode
   */
  parentActionGroupSignature?: ParentActionGroupSignature;
  /**
   * The configuration settings for a computer use action. Computer use is a new Anthropic Claude
   * model capability (in beta) available with Anthropic Claude 3.7 Sonnet and Claude 3.5 Sonnet v2
   * only. For more information, see Configure an Amazon Bedrock Agent to complete tasks with
   * computer use tools.
   */
  parentActionGroupSignatureParams?: Record<string, string>;
  /** Exactly one member is set. */
  actionGroupExecutor?: ActionGroupExecutor;
  /** Exactly one member is set. */
  apiSchema?: ApiSchema;
  /**
   * Specifies whether the action group is available for the agent to invoke or not when sending an
   * InvokeAgent request.
   */
  actionGroupState?: ActionGroupState;
  /** Exactly one member is set. */
  functionSchema?: FunctionSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsActiongroupsRequestSchema: Schema<AgentsAgentversionsActiongroupsRequest> =
  s.object<AgentsAgentversionsActiongroupsRequest>(
    {
      actionGroupName: s.string(),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      parentActionGroupSignature: s.optional(s.lazy(() => parentActionGroupSignatureSchema)),
      parentActionGroupSignatureParams: s.optional(s.record(s.string(), s.string())),
      actionGroupExecutor: s.optional(s.lazy(() => actionGroupExecutorSchema)),
      apiSchema: s.optional(s.lazy(() => apiSchemaSchema)),
      actionGroupState: s.optional(s.lazy(() => actionGroupStateSchema)),
      functionSchema: s.optional(s.lazy(() => functionSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
