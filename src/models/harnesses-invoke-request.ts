import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessMessageSchema, type HarnessMessage } from "./harness-message.js";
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

export type HarnessesInvokeRequest = {
  /** The messages to send to the agent. */
  messages: HarnessMessage[];
  /** Exactly one member is set. */
  model?: HarnessModelConfiguration;
  /** The system prompt to use for this invocation. If specified, overrides the harness default. */
  systemPrompt?: HarnessSystemContentBlock[];
  /**
   * The tools available to the agent for this invocation. If specified, overrides the harness
   * default.
   */
  tools?: HarnessTool[];
  /**
   * The skills available to the agent for this invocation. If specified, overrides the harness
   * default.
   */
  skills?: HarnessSkill[];
  /**
   * The tools that the agent is allowed to use for this invocation. If specified, overrides the
   * harness default.
   */
  allowedTools?: string[];
  /**
   * The maximum number of iterations the agent loop can execute. If specified, overrides the
   * harness default.
   */
  maxIterations?: number;
  /**
   * The maximum number of tokens the agent can generate per iteration. If specified, overrides the
   * harness default.
   */
  maxTokens?: number;
  /**
   * The maximum duration in seconds for the agent loop execution. If specified, overrides the
   * harness default.
   */
  timeoutSeconds?: number;
  /** The actor ID for memory operations. Overrides the actor ID configured on the harness. */
  actorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessesInvokeRequestSchema: Schema<HarnessesInvokeRequest> = s.object<HarnessesInvokeRequest>(
  {
    messages: s.array(s.lazy(() => harnessMessageSchema)),
    model: s.optional(s.lazy(() => harnessModelConfigurationSchema)),
    systemPrompt: s.optional(s.array(s.lazy(() => harnessSystemContentBlockSchema))),
    tools: s.optional(s.array(s.lazy(() => harnessToolSchema))),
    skills: s.optional(s.array(s.lazy(() => harnessSkillSchema))),
    allowedTools: s.optional(s.array(s.string())),
    maxIterations: s.optional(s.int()),
    maxTokens: s.optional(s.int()),
    timeoutSeconds: s.optional(s.int()),
    actorId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
