import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  harnessEnvironmentArtifactSchema,
  type HarnessEnvironmentArtifact,
} from "./harness-environment-artifact.js";
import {
  harnessEnvironmentProviderRequestSchema,
  type HarnessEnvironmentProviderRequest,
} from "./harness-environment-provider-request.js";
import { harnessHookSchema, type HarnessHook } from "./harness-hook.js";
import {
  harnessMemoryConfigurationSchema,
  type HarnessMemoryConfiguration,
} from "./harness-memory-configuration.js";
import {
  harnessModelConfigurationSchema,
  type HarnessModelConfiguration,
} from "./harness-model-configuration.js";
import { harnessSkillSchema, type HarnessSkill } from "./harness-skill.js";
import {
  harnessSystemContentBlockSchema,
  type HarnessSystemContentBlock,
} from "./harness-system-content-block.js";
import { harnessToolSchema, type HarnessTool } from "./harness-tool.js";
import {
  harnessTruncationConfigurationSchema,
  type HarnessTruncationConfiguration,
} from "./harness-truncation-configuration.js";

export type HarnessesRequest = {
  /**
   * The name of the harness. Must start with a letter and contain only alphanumeric characters and
   * underscores.
   */
  harnessName: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * The ARN of the IAM role that the harness assumes when running. This role must have permissions
   * for the services the agent needs to access, such as Amazon Bedrock for model invocation.
   */
  executionRoleArn: string;
  /** Exactly one member is set. */
  environment?: HarnessEnvironmentProviderRequest;
  /** Exactly one member is set. */
  environmentArtifact?: HarnessEnvironmentArtifact;
  /** Environment variables to set in the harness runtime environment. */
  environmentVariables?: Record<string, string>;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** Exactly one member is set. */
  model?: HarnessModelConfiguration;
  /** The system prompt that defines the agent's behavior and instructions. */
  systemPrompt?: HarnessSystemContentBlock[];
  /**
   * The tools available to the agent, such as remote MCP servers, AgentCore Gateway, AgentCore
   * Browser, Code Interpreter, or inline functions.
   */
  tools?: HarnessTool[];
  /**
   * The skills available to the agent. Skills are bundles of files that the agent can pull into its
   * context on demand.
   */
  skills?: HarnessSkill[];
  /**
   * The tools that the agent is allowed to use. Supports glob patterns such as * for all tools,
   * \@builtin for all built-in tools, or \@serverName/toolName for specific MCP server tools.
   */
  allowedTools?: string[];
  /** Exactly one member is set. */
  memory?: HarnessMemoryConfiguration;
  truncation?: HarnessTruncationConfiguration;
  /** The lifecycle hooks to run at defined points in the agent loop. */
  hooks?: HarnessHook[];
  /** The maximum number of iterations the agent loop can execute per invocation. */
  maxIterations?: number;
  /**
   * The maximum total number of output tokens the agent can generate across all model calls within
   * a single invocation.
   */
  maxTokens?: number;
  /** The maximum duration in seconds for the agent loop execution per invocation. */
  timeoutSeconds?: number;
  /** Tags to apply to the harness resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessesRequestSchema: Schema<HarnessesRequest> = s.object<HarnessesRequest>(
  {
    harnessName: s.string(),
    clientToken: s.optional(s.string()),
    executionRoleArn: s.string(),
    environment: s.optional(s.lazy(() => harnessEnvironmentProviderRequestSchema)),
    environmentArtifact: s.optional(s.lazy(() => harnessEnvironmentArtifactSchema)),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    model: s.optional(s.lazy(() => harnessModelConfigurationSchema)),
    systemPrompt: s.optional(s.array(s.lazy(() => harnessSystemContentBlockSchema))),
    tools: s.optional(s.array(s.lazy(() => harnessToolSchema))),
    skills: s.optional(s.array(s.lazy(() => harnessSkillSchema))),
    allowedTools: s.optional(s.array(s.string())),
    memory: s.optional(s.lazy(() => harnessMemoryConfigurationSchema)),
    truncation: s.optional(s.lazy(() => harnessTruncationConfigurationSchema)),
    hooks: s.optional(s.array(s.lazy(() => harnessHookSchema))),
    maxIterations: s.optional(s.int()),
    maxTokens: s.optional(s.int()),
    timeoutSeconds: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
