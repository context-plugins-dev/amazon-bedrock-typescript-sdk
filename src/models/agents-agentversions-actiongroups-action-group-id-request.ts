import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGroupExecutorSchema, type ActionGroupExecutor } from "./action-group-executor.js";
import { actionGroupStateSchema, type ActionGroupState } from "./action-group-state.js";
import { apiSchemaSchema, type ApiSchema } from "./api-schema.js";
import { functionSchemaSchema, type FunctionSchema } from "./function-schema.js";
import {
  parentActionGroupSignatureAgentsAgentversionsActiongroupsActionGroupIdRequestSchema,
  type ParentActionGroupSignatureAgentsAgentversionsActiongroupsActionGroupIdRequest,
} from "./parent-action-group-signature-agents-agentversions-actiongroups-action-group-id-request.js";

export type AgentsAgentversionsActiongroupsActionGroupIdRequest = {
  /** Specifies a new name for the action group. */
  actionGroupName: string;
  /** Specifies a new name for the action group. */
  description?: string;
  /**
   * Update the built-in or computer use action for this action group. If you specify a value, you
   * must leave the description, apiSchema, and actionGroupExecutor fields empty for this action
   * group. To allow your agent to request the user for additional information when trying to
   * complete a task, set this field to AMAZON.UserInput. To allow your agent to generate, run, and
   * troubleshoot code when trying to complete a task, set this field to AMAZON.CodeInterpreter. To
   * allow your agent to use an Anthropic computer use tool, specify one of the following values.
   * Computer use is a new Anthropic Claude mod
   */
  parentActionGroupSignature?: ParentActionGroupSignatureAgentsAgentversionsActiongroupsActionGroupIdRequest;
  /**
   * The configuration settings for a computer use action. Computer use is a new Anthropic Claude
   * model capability (in beta) available with Claude 3.7 Sonnet and Claude 3.5 Sonnet v2 only. For
   * more information, see Configure an Amazon Bedrock Agent to complete tasks with computer use
   * tools.
   */
  parentActionGroupSignatureParams?: Record<string, string>;
  /** Exactly one member is set. */
  actionGroupExecutor?: ActionGroupExecutor;
  /**
   * Specifies whether the action group is available for the agent to invoke or not when sending an
   * InvokeAgent request.
   */
  actionGroupState?: ActionGroupState;
  /** Exactly one member is set. */
  apiSchema?: ApiSchema;
  /** Exactly one member is set. */
  functionSchema?: FunctionSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsActiongroupsActionGroupIdRequestSchema: Schema<AgentsAgentversionsActiongroupsActionGroupIdRequest> =
  s.object<AgentsAgentversionsActiongroupsActionGroupIdRequest>(
    {
      actionGroupName: s.string(),
      description: s.optional(s.string()),
      parentActionGroupSignature: s.optional(
        s.lazy(() => parentActionGroupSignatureAgentsAgentversionsActiongroupsActionGroupIdRequestSchema),
      ),
      parentActionGroupSignatureParams: s.optional(s.record(s.string(), s.string())),
      actionGroupExecutor: s.optional(s.lazy(() => actionGroupExecutorSchema)),
      actionGroupState: s.optional(s.lazy(() => actionGroupStateSchema)),
      apiSchema: s.optional(s.lazy(() => apiSchemaSchema)),
      functionSchema: s.optional(s.lazy(() => functionSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
