import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaborationAgentsRequestSchema,
  type AgentCollaborationAgentsRequest,
} from "./agent-collaboration-agents-request.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";
import { customOrchestrationSchema, type CustomOrchestration } from "./custom-orchestration.js";
import { memoryConfigurationSchema, type MemoryConfiguration } from "./memory-configuration.js";
import {
  orchestrationTypeAgentsRequestSchema,
  type OrchestrationTypeAgentsRequest,
} from "./orchestration-type-agents-request.js";
import {
  promptOverrideConfigurationSchema,
  type PromptOverrideConfiguration,
} from "./prompt-override-configuration.js";

export type AgentsRequest = {
  /** A name for the agent that you create. */
  agentName: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Instructions that tell the agent what it should do and how it should interact with users. */
  instruction?: string;
  /**
   * The identifier for the model that you want to be used for orchestration by the agent you
   * create. The modelId to provide depends on the type of model or throughput that you use: If you
   * use a base model, specify the model ID or its ARN. For a list of model IDs for base models, see
   * Amazon Bedrock base model IDs (on-demand throughput) in the Amazon Bedrock User Guide. If you
   * use an inference profile, specify the inference profile ID or its ARN. For a list of inference
   * profile IDs, see Supported Regions and models for cross-region inference in the Amazon Bedrock
   * User Guide. If you use a provisioned
   */
  foundationModel?: string;
  /** A description of the agent. */
  description?: string;
  /**
   * Specifies the type of orchestration strategy for the agent. This is set to DEFAULT
   * orchestration type, by default.
   */
  orchestrationType?: OrchestrationTypeAgentsRequest;
  customOrchestration?: CustomOrchestration;
  /**
   * The number of seconds for which Amazon Bedrock keeps information about a user's conversation
   * with the agent. A user interaction remains active for the amount of time specified. If no
   * conversation occurs during this time, the session expires and Amazon Bedrock deletes any data
   * provided before the timeout.
   */
  idleSessionTtlInSeconds?: number;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the
   * agent.
   */
  agentResourceRoleArn?: string;
  /** The Amazon Resource Name (ARN) of the KMS key with which to encrypt the agent. */
  customerEncryptionKeyArn?: string;
  /** Any tags that you want to attach to the agent. */
  tags?: Record<string, string>;
  promptOverrideConfiguration?: PromptOverrideConfiguration;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  memoryConfiguration?: MemoryConfiguration;
  /** The agent's collaboration role. */
  agentCollaboration?: AgentCollaborationAgentsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsRequestSchema: Schema<AgentsRequest> = s.object<AgentsRequest>(
  {
    agentName: s.string(),
    clientToken: s.optional(s.string()),
    instruction: s.optional(s.string()),
    foundationModel: s.optional(s.string()),
    description: s.optional(s.string()),
    orchestrationType: s.optional(s.lazy(() => orchestrationTypeAgentsRequestSchema)),
    customOrchestration: s.optional(s.lazy(() => customOrchestrationSchema)),
    idleSessionTtlInSeconds: s.optional(s.int()),
    agentResourceRoleArn: s.optional(s.string()),
    customerEncryptionKeyArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    promptOverrideConfiguration: s.optional(s.lazy(() => promptOverrideConfigurationSchema)),
    guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
    memoryConfiguration: s.optional(s.lazy(() => memoryConfigurationSchema)),
    agentCollaboration: s.optional(s.lazy(() => agentCollaborationAgentsRequestSchema)),
    _keysMap: {
      idleSessionTtlInSeconds: "idleSessionTTLInSeconds",
    },
  },
  { additionalProperties: s.json() },
);
