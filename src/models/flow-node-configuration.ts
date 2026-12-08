import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentFlowNodeConfigurationSchema,
  type AgentFlowNodeConfiguration,
} from "./agent-flow-node-configuration.js";
import {
  conditionFlowNodeConfigurationSchema,
  type ConditionFlowNodeConfiguration,
} from "./condition-flow-node-configuration.js";
import {
  inlineCodeFlowNodeConfigurationSchema,
  type InlineCodeFlowNodeConfiguration,
} from "./inline-code-flow-node-configuration.js";
import {
  knowledgeBaseFlowNodeConfigurationSchema,
  type KnowledgeBaseFlowNodeConfiguration,
} from "./knowledge-base-flow-node-configuration.js";
import {
  lambdaFunctionFlowNodeConfigurationSchema,
  type LambdaFunctionFlowNodeConfiguration,
} from "./lambda-function-flow-node-configuration.js";
import {
  lexFlowNodeConfigurationSchema,
  type LexFlowNodeConfiguration,
} from "./lex-flow-node-configuration.js";
import {
  loopControllerFlowNodeConfigurationSchema,
  type LoopControllerFlowNodeConfiguration,
} from "./loop-controller-flow-node-configuration.js";
import {
  loopFlowNodeConfigurationSchema,
  type LoopFlowNodeConfiguration,
} from "./loop-flow-node-configuration.js";
import {
  promptFlowNodeConfigurationSchema,
  type PromptFlowNodeConfiguration,
} from "./prompt-flow-node-configuration.js";
import {
  retrievalFlowNodeConfigurationSchema,
  type RetrievalFlowNodeConfiguration,
} from "./retrieval-flow-node-configuration.js";
import {
  storageFlowNodeConfigurationSchema,
  type StorageFlowNodeConfiguration,
} from "./storage-flow-node-configuration.js";

/** Exactly one member is set. */
export type FlowNodeConfiguration = {
  input?: Record<string, unknown>;
  output?: Record<string, unknown>;
  knowledgeBase?: KnowledgeBaseFlowNodeConfiguration;
  condition?: ConditionFlowNodeConfiguration;
  lex?: LexFlowNodeConfiguration;
  prompt?: PromptFlowNodeConfiguration;
  lambdaFunction?: LambdaFunctionFlowNodeConfiguration;
  storage?: StorageFlowNodeConfiguration;
  agent?: AgentFlowNodeConfiguration;
  retrieval?: RetrievalFlowNodeConfiguration;
  iterator?: Record<string, unknown>;
  collector?: Record<string, unknown>;
  inlineCode?: InlineCodeFlowNodeConfiguration;
  loop?: LoopFlowNodeConfiguration;
  loopInput?: Record<string, unknown>;
  loopController?: LoopControllerFlowNodeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowNodeConfigurationSchema: Schema<FlowNodeConfiguration> = s.object<FlowNodeConfiguration>(
  {
    input: s.optional(s.record(s.string(), s.unknown())),
    output: s.optional(s.record(s.string(), s.unknown())),
    knowledgeBase: s.optional(s.lazy(() => knowledgeBaseFlowNodeConfigurationSchema)),
    condition: s.optional(s.lazy(() => conditionFlowNodeConfigurationSchema)),
    lex: s.optional(s.lazy(() => lexFlowNodeConfigurationSchema)),
    prompt: s.optional(s.lazy(() => promptFlowNodeConfigurationSchema)),
    lambdaFunction: s.optional(s.lazy(() => lambdaFunctionFlowNodeConfigurationSchema)),
    storage: s.optional(s.lazy(() => storageFlowNodeConfigurationSchema)),
    agent: s.optional(s.lazy(() => agentFlowNodeConfigurationSchema)),
    retrieval: s.optional(s.lazy(() => retrievalFlowNodeConfigurationSchema)),
    iterator: s.optional(s.record(s.string(), s.unknown())),
    collector: s.optional(s.record(s.string(), s.unknown())),
    inlineCode: s.optional(s.lazy(() => inlineCodeFlowNodeConfigurationSchema)),
    loop: s.optional(s.lazy(() => loopFlowNodeConfigurationSchema)),
    loopInput: s.optional(s.record(s.string(), s.unknown())),
    loopController: s.optional(s.lazy(() => loopControllerFlowNodeConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
