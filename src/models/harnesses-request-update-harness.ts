import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessEnvironmentProviderRequestSchema,
  type HarnessEnvironmentProviderRequest,
} from "./harness-environment-provider-request.js";
import { harnessHookSchema, type HarnessHook } from "./harness-hook.js";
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
import {
  updatedAuthorizerConfigurationSchema,
  type UpdatedAuthorizerConfiguration,
} from "./updated-authorizer-configuration.js";
import {
  updatedHarnessEnvironmentArtifactSchema,
  type UpdatedHarnessEnvironmentArtifact,
} from "./updated-harness-environment-artifact.js";
import {
  updatedHarnessMemoryConfigurationSchema,
  type UpdatedHarnessMemoryConfiguration,
} from "./updated-harness-memory-configuration.js";

export type HarnessesRequestUpdateHarness = {
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * The ARN of the IAM role that the harness assumes when running. If not specified, the existing
   * value is retained.
   */
  executionRoleArn?: string;
  /** Exactly one member is set. */
  environment?: HarnessEnvironmentProviderRequest;
  environmentArtifact?: UpdatedHarnessEnvironmentArtifact;
  /**
   * Environment variables to set in the harness runtime environment. If specified, this replaces
   * all existing environment variables. If not specified, the existing value is retained.
   */
  environmentVariables?: Record<string, string>;
  authorizerConfiguration?: UpdatedAuthorizerConfiguration;
  /** Exactly one member is set. */
  model?: HarnessModelConfiguration;
  /**
   * The system prompt that defines the agent's behavior. If not specified, the existing value is
   * retained.
   */
  systemPrompt?: HarnessSystemContentBlock[];
  /**
   * The tools available to the agent. If specified, this replaces all existing tools. If not
   * specified, the existing value is retained.
   */
  tools?: HarnessTool[];
  /**
   * The skills available to the agent. If specified, this replaces all existing skills. If not
   * specified, the existing value is retained.
   */
  skills?: HarnessSkill[];
  /**
   * The tools that the agent is allowed to use. If specified, this replaces all existing allowed
   * tools. If not specified, the existing value is retained.
   */
  allowedTools?: string[];
  memory?: UpdatedHarnessMemoryConfiguration;
  truncation?: HarnessTruncationConfiguration;
  /**
   * The lifecycle hooks to run at defined points in the agent loop. If specified, this replaces all
   * existing hooks. If not specified, the existing hooks are retained.
   */
  hooks?: HarnessHook[];
  /**
   * The maximum number of iterations the agent loop can execute per invocation. If not specified,
   * the existing value is retained.
   */
  maxIterations?: number;
  /**
   * The maximum total number of output tokens the agent can generate across all model calls within
   * a single invocation. If not specified, the existing value is retained.
   */
  maxTokens?: number;
  /**
   * The maximum duration in seconds for the agent loop execution per invocation. If not specified,
   * the existing value is retained.
   */
  timeoutSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessesRequestUpdateHarnessSchema: Schema<HarnessesRequestUpdateHarness> =
  s.object<HarnessesRequestUpdateHarness>(
    {
      clientToken: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      environment: s.optional(s.lazy(() => harnessEnvironmentProviderRequestSchema)),
      environmentArtifact: s.optional(s.lazy(() => updatedHarnessEnvironmentArtifactSchema)),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      authorizerConfiguration: s.optional(s.lazy(() => updatedAuthorizerConfigurationSchema)),
      model: s.optional(s.lazy(() => harnessModelConfigurationSchema)),
      systemPrompt: s.optional(s.array(s.lazy(() => harnessSystemContentBlockSchema))),
      tools: s.optional(s.array(s.lazy(() => harnessToolSchema))),
      skills: s.optional(s.array(s.lazy(() => harnessSkillSchema))),
      allowedTools: s.optional(s.array(s.string())),
      memory: s.optional(s.lazy(() => updatedHarnessMemoryConfigurationSchema)),
      truncation: s.optional(s.lazy(() => harnessTruncationConfigurationSchema)),
      hooks: s.optional(s.array(s.lazy(() => harnessHookSchema))),
      maxIterations: s.optional(s.int()),
      maxTokens: s.optional(s.int()),
      timeoutSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
