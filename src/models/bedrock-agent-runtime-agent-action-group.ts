import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeActionGroupExecutorSchema,
  type BedrockAgentRuntimeActionGroupExecutor,
} from "./bedrock-agent-runtime-action-group-executor.js";
import {
  bedrockAgentRuntimeApiSchemaSchema,
  type BedrockAgentRuntimeApiSchema,
} from "./bedrock-agent-runtime-api-schema.js";
import {
  bedrockAgentRuntimeFunctionSchemaSchema,
  type BedrockAgentRuntimeFunctionSchema,
} from "./bedrock-agent-runtime-function-schema.js";
import {
  parentActionGroupSignatureSchema,
  type ParentActionGroupSignature,
} from "./parent-action-group-signature.js";

export type BedrockAgentRuntimeAgentActionGroup = {
  /** The name of the action group. */
  actionGroupName: string;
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
  /** Exactly one member is set. */
  actionGroupExecutor?: BedrockAgentRuntimeActionGroupExecutor;
  /** Exactly one member is set. */
  apiSchema?: BedrockAgentRuntimeApiSchema;
  /** Exactly one member is set. */
  functionSchema?: BedrockAgentRuntimeFunctionSchema;
  /**
   * The configuration settings for a computer use action. Computer use is a new Anthropic Claude
   * model capability (in beta) available with Claude 3.7 Sonnet and Claude 3.5 Sonnet v2 only. For
   * more information, see Configure an Amazon Bedrock Agent to complete tasks with computer use
   * tools.
   */
  parentActionGroupSignatureParams?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeAgentActionGroupSchema: Schema<BedrockAgentRuntimeAgentActionGroup> =
  s.object<BedrockAgentRuntimeAgentActionGroup>(
    {
      actionGroupName: s.string(),
      description: s.optional(s.string()),
      parentActionGroupSignature: s.optional(s.lazy(() => parentActionGroupSignatureSchema)),
      actionGroupExecutor: s.optional(s.lazy(() => bedrockAgentRuntimeActionGroupExecutorSchema)),
      apiSchema: s.optional(s.lazy(() => bedrockAgentRuntimeApiSchemaSchema)),
      functionSchema: s.optional(s.lazy(() => bedrockAgentRuntimeFunctionSchemaSchema)),
      parentActionGroupSignatureParams: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
