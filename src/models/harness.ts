import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  harnessEnvironmentArtifactSchema,
  type HarnessEnvironmentArtifact,
} from "./harness-environment-artifact.js";
import {
  harnessEnvironmentProviderSchema,
  type HarnessEnvironmentProvider,
} from "./harness-environment-provider.js";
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
import {
  statusAmazonBedrockHarnessesApiSchema,
  type StatusAmazonBedrockHarnessesApi,
} from "./status-amazon-bedrock-harnesses-api.js";

export type Harness = {
  /** The ID of the harness. */
  harnessId: string;
  /** The name of the harness. */
  harnessName: string;
  /** The ARN of the harness. */
  arn: string;
  /** The status of the harness. */
  status: StatusAmazonBedrockHarnessesApi;
  /** The version of the harness. Incremented on every successful UpdateHarness. */
  harnessVersion?: string;
  /** IAM role the harness assumes when running. */
  executionRoleArn: string;
  /** The createdAt time of the harness. */
  createdAt: Date;
  /** The updatedAt time of the harness. */
  updatedAt: Date;
  /** Exactly one member is set. */
  model: HarnessModelConfiguration;
  /** The system prompt of the harness. */
  systemPrompt: HarnessSystemContentBlock[];
  /** The tools of the harness. */
  tools: HarnessTool[];
  /** The skills of the harness. */
  skills: HarnessSkill[];
  /** The allowed tools of the harness. All tools are allowed by default. */
  allowedTools: string[];
  truncation: HarnessTruncationConfiguration;
  /** Exactly one member is set. */
  environment: HarnessEnvironmentProvider;
  /** Exactly one member is set. */
  environmentArtifact?: HarnessEnvironmentArtifact;
  /** Environment variables exposed in the environment in which the harness operates. */
  environmentVariables?: Record<string, string>;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** Exactly one member is set. */
  memory?: HarnessMemoryConfiguration;
  /** The lifecycle hooks configured for the harness. */
  hooks?: HarnessHook[];
  /** The maximum number of iterations in the agent loop allowed before exiting per invocation. */
  maxIterations?: number;
  /**
   * The maximum total number of output tokens the agent can generate across all model calls within
   * a single invocation.
   */
  maxTokens?: number;
  /** The maximum duration per invocation. */
  timeoutSeconds?: number;
  /** Reason why create or update operations fail. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSchema: Schema<Harness> = s.object<Harness>(
  {
    harnessId: s.string(),
    harnessName: s.string(),
    arn: s.string(),
    status: statusAmazonBedrockHarnessesApiSchema,
    harnessVersion: s.optional(s.string()),
    executionRoleArn: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    model: harnessModelConfigurationSchema,
    systemPrompt: s.array(s.lazy(() => harnessSystemContentBlockSchema)),
    tools: s.array(s.lazy(() => harnessToolSchema)),
    skills: s.array(s.lazy(() => harnessSkillSchema)),
    allowedTools: s.array(s.string()),
    truncation: harnessTruncationConfigurationSchema,
    environment: harnessEnvironmentProviderSchema,
    environmentArtifact: s.optional(s.lazy(() => harnessEnvironmentArtifactSchema)),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    memory: s.optional(s.lazy(() => harnessMemoryConfigurationSchema)),
    hooks: s.optional(s.array(s.lazy(() => harnessHookSchema))),
    maxIterations: s.optional(s.int()),
    maxTokens: s.optional(s.int()),
    timeoutSeconds: s.optional(s.int()),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
